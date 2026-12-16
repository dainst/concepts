import {Concept, IdentityType} from './concept';
import {Settings} from './settings';

export interface SearchResult {
  selector: ConceptSelector,
  count: number;
  warnings: string[];
  results: Concept[];
}


export const searchShards = [
  'labels',
  'relations',
  'geographical_extents',
  'temporal_extents',
  'title',
  'description',
  'sources',
  'identities'
] as const;

export type SearchShard = typeof searchShards[number];

export interface ConceptSelector {
  q?: string;
  quickConcept?: string;
  domain?: string | string[];
  id?: string;
  type?:  IdentityType | IdentityType[];
  limit?: number;
  offset?: number;
  shards?: SearchShard[];
  forceCache?: boolean;
  preferredLanguage?: string;
  preferTransliteration?: boolean;
  geoExportFormat?: 'GeoJSON' | 'WKT';
  includeIds?: boolean;
  includeDeleted?: boolean;
}

export type ConceptQueryWithSettings =
  Omit<ConceptSelector, keyof Settings> &
  Required<Pick<ConceptSelector, keyof Settings>>;

// TS2320: Interface Mix cannot simultaneously extend types B and A
// Named property propB of types B and A are not identical.
