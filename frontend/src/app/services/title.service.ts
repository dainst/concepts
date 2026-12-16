import {inject, Service} from '@angular/core';
import {Concept, Identity} from 'concepts-common/interfaces/concept';
import {BehaviorSubject, map, Observable, Subscription} from 'rxjs';
import {stringifyId} from 'concepts-common/functions/concept-id';
import {BackendService} from './backend.service';

// TODO: merge this with language service and the similar functionality from graph and timeline

@Service()
export class TitleService {
  private bs = inject(BackendService);

  private readonly cache: {
    [type: string]: {
      [id: string]: {
        value$: BehaviorSubject<Concept>;
        request?: Subscription;
      }
    }
  } = {};

  get$(id: Identity): Observable<Concept> {
    this.cache[id.type] ??= {};

    const existing = this.cache[id.type][id.id];

    if (existing) {
      return existing.value$.asObservable();
    }

    const value$ = new BehaviorSubject<Concept>({
      id: 'loading',
      title: stringifyId(id) + ' (…)',
      domain: 'unknown'
    });

    const request = this.bs
      .search({...id, shards: ['title']})
      .pipe(map(res => {
        if (res.count === 0) return <Concept>{id: 'no-title', title: stringifyId(id) + ' (!)'};
        if (res.count > 1) throw new Error('something went wrong');
        return res.results[0];
      }))
      .subscribe(value => value$.next(value));

    this.cache[id.type][id.id] = {
      value$,
      request
    };

    return value$.asObservable();
  }

  set(concept: Concept): void {
    (concept.identities || [{type: 'concepts', id: concept.id}])
      .forEach(id => {
        // TODO check if title is actually here
        this.cache[id.type] ??= {};

        const existing = this.cache[id.type][id.id];

        if (existing) {
          existing.request?.unsubscribe();
          existing.request = undefined;
          existing.value$.next(concept);
          return;
        }

        const value$ = new BehaviorSubject<Concept>(concept);

        this.cache[id.type][id.id] = {
          value$
        };
      });
  }
}
