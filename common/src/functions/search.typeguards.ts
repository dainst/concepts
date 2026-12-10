import {isConcept, isIdentity} from './concept.typeguards';

export const isSearchShard = (thing: unknown): thing is SearchShard =>
  (typeof thing === 'string') && (searchShards as readonly string[]).includes(thing);


// generated with script/creates-typeguards.ts

import {SearchResult, ConceptSelector, searchShards, SearchShard} from '../interfaces/search';

export const isSearchResult = (thing: unknown): thing is SearchResult =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('selector' in thing)
	&& (isConceptSelector(thing.selector))
	&& ('count' in thing)
	&& (typeof thing.count === 'number')
	&& ('warnings' in thing)
	&& (Array.isArray(thing.warnings))
	&& (thing.warnings.every(e => typeof e === 'string'))
	&& ('results' in thing)
	&& (Array.isArray(thing.results))
	&& (thing.results.every(isConcept));

export const isConceptSelector = (thing: unknown): thing is ConceptSelector =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ((!('q' in thing)) || ('q' in thing && typeof thing.q === 'string'))
	&& ((!('quickConcept' in thing)) || ('quickConcept' in thing && typeof thing.quickConcept === 'string'))
	&& ((!('domain' in thing)) || ('domain' in thing && (typeof thing.domain === 'string') || (Array.isArray(thing.domain) && thing.domain.every(e => typeof e === 'string'))))
	&& ((!('id' in thing)) || ('id' in thing && typeof thing.id === 'string'))
	&& ((!('limit' in thing)) || ('limit' in thing && typeof thing.limit === 'number'))
	&& ((!('offset' in thing)) || ('offset' in thing && typeof thing.offset === 'number'))
	&& ((!('shards' in thing)) || ('shards' in thing && (typeof thing.shards === 'string' && ["relations","geographical_extends","temporal_extends","title","description","sources"].includes(thing.shards))))
	&& ((!('forceCache' in thing)) || ('forceCache' in thing && typeof thing.forceCache === 'boolean'))
	&& ((!('preferredLanguage' in thing)) || ('preferredLanguage' in thing && typeof thing.preferredLanguage === 'string'))
	&& ((!('preferTransliteration' in thing)) || ('preferTransliteration' in thing && typeof thing.preferTransliteration === 'boolean'))
	&& ((!('geoExportFormat' in thing)) || ('geoExportFormat' in thing && (typeof thing.geoExportFormat === 'string' && ["GeoJSON","WKT"].includes(thing.geoExportFormat))))
	&& ((!('includeIds' in thing)) || ('includeIds' in thing && typeof thing.includeIds === 'boolean'))
	&& ((!('includeDeleted' in thing)) || ('includeDeleted' in thing && typeof thing.includeDeleted === 'boolean'))
	&& ((!('identity' in thing)) || ('identity' in thing && isIdentity(thing.identity)))
