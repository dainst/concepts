import {Injectable, OnModuleDestroy, OnModuleInit} from '@nestjs/common';
import {DatabaseError, Pool, PoolClient, QueryResult, QueryResultRow, types} from 'pg';
import {DBStatus} from 'common/interfaces/default';
import {CacheService} from '../cache/cache.service';
import {ApiError} from '../../classes/api-error';
import {ConceptRow} from '../../interfaces/concept-row';
import {convertConceptRow} from '../../functions/convert-concept-row';
import {Concept, IdentityType} from 'common/interfaces/concept';
import {ConceptQueryWithSettings, ConceptSelector, SearchResult} from 'common/interfaces/search';
import {ConceptHistory} from 'common/interfaces/concept-history';
import {convertHistoryRow} from '../../functions/convert-history-row';
import {searchCountSql, searchSql} from '../../functions/search-sql';
import {getAllDomainsSql, getConceptHistorySql, getDomainSql} from '../../functions/get-sql';
import {insertSql} from '../../functions/insert-sql';
import {SqlCommand} from '../../interfaces/sql';
import {deleteSql} from '../../functions/delete-sql';
import {validateConcept} from '../../functions/validate';
import {
  conceptItemDiff,
  getItemId,
  relationsDiff
} from '../../functions/concept';
import {isConceptRow} from '../../functions/rows.typeguards';
import {
  CachedObjectType,
  CacheServiceResponse,
  CacheServiceStoreKey
} from '../../interfaces/cache';
import {HistoryRow} from '../../interfaces/history-row';
import {getErrorCode, getErrorMessage} from '../../functions/error';
import {EnvironmentService} from '../environment/environment.service';
import {Domain} from 'common/interfaces/domain';
import {isDomain} from 'common/functions/domain.typeguards';
import {User} from 'common/interfaces/user';
import {SettingsService} from '../settings/settings.service';
import {Statistic, StatisticVar} from 'common/interfaces/statistic';
import {convertStatisticResult} from '../../functions/convert-statistic-result';
import {statisticSql} from '../../functions/statistic.sql';

@Injectable()
export class DbService implements OnModuleInit, OnModuleDestroy {
  private readonly pool: Pool;
  private status: DBStatus = {
    status: null,
    version: null
  };
  private lastRateLimitCall: number = 0;
  private defaultClient: PoolClient | undefined;
  private lastQuery: SqlCommand = [''];

  constructor(
    private readonly cs: CacheService,
    private readonly es: EnvironmentService,
    private readonly ss: SettingsService
  ) {
    this.pool = new Pool(this.es.get().db);
  }

  async onModuleInit(): Promise<void> {
    await this.connect();
    this.status = await this.queryStatus();
  }

  private async connect(retries: number = 5): Promise<void> {
    this.status = {
      status: 'connecting',
      version: String(6 - retries)
    };
    try {
      types.setTypeParser(types.builtins.INT8, Number);
      this.defaultClient = await this.pool.connect();
      console.log('[DB] Connected');
    } catch (err) {
      console.error(`[DB] Failed to connect (attempt ${6 - retries}):`, getErrorMessage(err));
      if (retries) return new Promise(resolve => {
        setTimeout(
          () => {
            void this.connect(retries - 1).then(resolve);
          },
          1500
        );
      });
      this.status = {
        status: 'offline',
        version: null
      };

      throw new ApiError('internal-server-error', [
        `DB connection failed after ${6 - retries} attempts`,
         String(getErrorCode(err))
      ]);
    }
  }

  private async queryStatus(): Promise<DBStatus> {
    try {
      const result = await this.pool.query<{ val: string }>(
        "select * from meta where key = 'schema-version'"
      );
      return {
        status: 'online',
        version: result.rows[0]?.val || null
      };
    } catch (e) {
      console.error(`Can not fetch DB version`, e);
    }
    return {
      status: 'offline',
      version: null
    };
  }

  async onModuleDestroy(): Promise<void> {
    this.defaultClient?.release();
    await this.pool.end();
  }

  async query<T extends QueryResultRow>(
    sql: string,
    params: (string | number | boolean | null)[] = [],
    cacheId: CacheServiceStoreKey | null = null,
    rateLimit: boolean = false
  ): Promise<QueryResult<T>> {
    let cachedHash: string = '';
    if (cacheId != null) {
      const cached: CacheServiceResponse<typeof cacheId> = this.cs.get<typeof cacheId>(cacheId, sql + params?.join());
      if (cached.result) {
        this.lastQuery = ['cache', cacheId, sql, ...params];
        return cached.result as unknown as QueryResult<T>;
      }
      cachedHash = cached.hash;
    }

    if (rateLimit && Date.now() - this.lastRateLimitCall <= 30000) {
      throw new ApiError('rate-limit-exceeded');
    }
    if (rateLimit) {
      this.lastRateLimitCall = Date.now();
    }

    let res: QueryResult<T>;
    try {
      this.lastQuery = [sql, ...params];
      res = await this.pool.query<T>(sql, params);
    } catch (e) {
      let msg: string = 'unknwon';
      if (e instanceof DatabaseError) {
        msg = e.message;// TODO fetch more information
      } else if (e instanceof Error) {
        msg = e.message;
      }
      throw new ApiError('unpredicted-internal-server-error', [msg, sql, ...params.map(String)]); // TODO error type fpr sql error
    }

    if (cacheId != null) {
      this.cs.store(
        cacheId,
        sql + params?.join(),
        res as unknown as CachedObjectType<typeof cacheId>, // TODO get rid of type assertion
        cachedHash
      );
    }

    return res;
  }

  async transaction(commands: SqlCommand[]): Promise<QueryResult[]> {
    const client = await this.pool.connect();

    let queryNr = 0;
    try {
      await client.query('BEGIN');
      const results = [];
      for (const command of commands) {
        // oldschool loop to keep it sync
        results.push(await client.query(command[0], command.slice(1)));
        queryNr++;
      }
      await client.query('COMMIT');
      return results;
    } catch (e: unknown) {
      await client.query('ROLLBACK');
      if (e instanceof DatabaseError) {
        const params: string[] = [
          e.message,
          queryNr,
          (commands[queryNr] ?? ['unknown command'])[0],
          e.code
        ].map(String);
        throw new ApiError(
          'db-transaction-error',
          params,
          (commands[queryNr] ?? ['']).slice(1)
        );
      }
      throw e;
    } finally {
      client.release();
    }
  }

  getStatus(): DBStatus {
    return this.status;
  }

  private async queryConcepts(
    selector: ConceptQueryWithSettings
  ): Promise<ConceptRow[]> {
    const [query, ...params] = searchSql(selector);
    const res = await this.query<ConceptRow>(
      query,
      params,
      selector.forceCache ? 'concepts' : null,
      Number(selector.limit) > 30
    );
    const correctRows = res.rows
      // .filter(isConceptRow);
    if (correctRows.length < res.rows.length)
      throw new ApiError('internal-server-error', ['Not found']); // TODO better error
    return correctRows;
  }

  private async getSearchResultCount(
    selector: ConceptSelector,
    found: number
  ): Promise<number> {
    if (!found) return 0;
    if (selector.limit && found > selector.limit) return NaN;
    if (selector.limit && found < selector.limit)
      return Number(selector.offset) + found;
    if (selector.id && selector.type) return found; // 0 or 1
    return this.getAvailableSearchResultCount(selector);
  }

  private async getAvailableSearchResultCount(
    selector: ConceptSelector
  ): Promise<number> {
    const [sql, ...params] = searchCountSql(selector);
    const res = await this.query<{ count: number }>(sql, params, 'count');
    return res.rows[0].count;
  }

  async getConcept(
    id: string,
    type: IdentityType = 'concepts',
    requester: User|null = null
  ): Promise<Concept | null> {
    const conceptRows = await this.queryConcepts({
      ...this.ss.get(),
      ...{preferredLanguage: requester ? requester.preferredLanguage : this.ss.get().preferredLanguage},
      type,
      id,
      limit: 1,
      offset: 0,
      shards: [
        'labels',
        'relations',
        'geographical_extents',
        'temporal_extents',
        'title',
        'description',
        'sources',
        'identities'
      ],
      includeIds: true,
      includeDeleted: true
    });
    return conceptRows[0] ? convertConceptRow(conceptRows[0]) : null;
  }

  async search(selector: ConceptSelector, requester: User|null): Promise<SearchResult> {
    const results: Concept[] = (await this.queryConcepts({
      ...this.ss.get(),
      ...{preferredLanguage: requester ? requester.preferredLanguage : this.ss.get().preferredLanguage},
      ...selector,
      includeIds: false
    }))
      .map(convertConceptRow);
    const count = await this.getSearchResultCount(selector, results.length);
    return {
      selector,
      results,
      count,
      warnings: []
    };
  }

  async getConceptHistory(id: string): Promise<ConceptHistory> {
    return (
      await this.query<HistoryRow>(getConceptHistorySql, [id])
    ).rows.map(convertHistoryRow);
  }

  async upcertConcept(concept: Concept, user: User): Promise<Concept> {
    if (!user.groups.includes(concept.domain)) throw new ApiError('no-domain-access-write', [concept.domain]);

    const commands: SqlCommand[] = [['set constraints all deferred;']];
    if (!concept.id) {
      const insertConcept = insertSql.concept(concept);
      concept = {
        ...concept,
        id: insertConcept[1]
      };
      commands.push(
        insertConcept,
        insertSql.user(user.name, user.email),
        insertSql.conceptHistory(concept.id, 'create', user.email)
      );

    } else {
      const currentVersion = await this.getConcept(concept.id);
      if (currentVersion) {
        const eventSql = insertSql.conceptHistory(concept.id, 'edit', user.email);
        commands.push(
          insertSql.user(user.name, user.email),
          eventSql,
          insertSql.snapshot(eventSql[1], currentVersion, 1)
        );

        const deleteRemoved = [
          ...conceptItemDiff('labels', currentVersion, concept)
            .map(getItemId)
            .map(deleteSql.label),
          ...conceptItemDiff('geographicalExtents', currentVersion, concept)
            .map(getItemId)
            .map(deleteSql.geographicalExtent),
          ...conceptItemDiff('temporalExtents', currentVersion, concept)
            .map(getItemId)
            .map(deleteSql.temporalExtent),
          ...conceptItemDiff('sources', currentVersion, concept)
            .map(getItemId)
            .map(deleteSql.source),
          ...relationsDiff(currentVersion, concept).map(deleteSql.relation)
        ];
        // TODO x identities
        commands.push(...deleteRemoved);

        if (currentVersion.domain !== concept.domain) {
          if (!user.groups.includes(currentVersion.domain))
            throw new ApiError('no-domain-access-write', [currentVersion.domain]);
          commands.push(
            insertSql.concept(concept),
            insertSql.conceptHistory(concept.id, 'change-domain', user.email, currentVersion.domain)
          );
        }

      } else {
        commands.push(
          insertSql.concept(concept),
          insertSql.user(user.name, user.email),
          insertSql.conceptHistory(concept.id, 'create', user.email)
        );
      }
    }
    const issues = validateConcept(concept);
    if (issues.length) throw new ApiError('invalid-data', issues);

    commands.push(
      ...(concept.labels ?? []).map(label =>
        insertSql.label(concept.id, label)
      ),
      ...(concept.temporalExtents ?? []).map(te =>
        insertSql.temporalExtent(concept.id, te)
      ),
      ...(concept.geographicalExtents ?? []).map(ge =>
        insertSql.geographicalExtent(concept.id, ge)
      ),
      ...(concept.relations ?? []).map(r =>
        insertSql.relation(concept.id, r)
      ),
      ...(concept.sources ?? []).map(s =>
        insertSql.source(concept.id, s)
      )
    );

    // console.log(commands);

    await this.transaction(commands);

    // console.log(results);

    return concept;
  }

  async upcertDomain(domain: Domain): Promise<void> {
    const commands: SqlCommand[] = [['set constraints all deferred;']];
    commands.push(insertSql.domain(domain.id));
    if (domain.root) {
      commands.push(insertSql.domainRoot(domain.id, domain.root));
    } else {
      // TODO delete domainRoot in case
    }
    await this.transaction(commands);
  }

  async getDomain(domainId: string): Promise<Domain> {
    const res = await this.query(getDomainSql, [domainId]);
    if (res.rows.length < 1) throw new ApiError('not-found', ['domain', domainId]);
    const domain = res.rows[0]?.['node'];
    if (!isDomain(domain)) throw new ApiError('internal-server-error', ['could not fetch domain', domainId]);
    return domain;
  }

  async getDomains(): Promise<Domain[]> {
    const res = await this.query(getAllDomainsSql);
    const domains = res.rows.map(row => row?.['node']);
    let mistake = domains.find(row => !isDomain(row));
    if (mistake) throw new ApiError('internal-server-error', ['could not fetch domains', JSON.stringify(mistake)]);
    return domains;
  }

  async getStatistic(var1: StatisticVar, var2: StatisticVar | undefined): Promise<Statistic> {
    const sql = statisticSql(var1, var2 ?? null);
    const res  = await this.query(sql);
    return convertStatisticResult(var1, var2 ?? null, res);
  }
}
