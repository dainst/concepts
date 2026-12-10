import {IdentityType, Identity, LabelType} from 'common/interfaces/concept';


export interface ConceptRow {
  readonly id: string;
  readonly domain: string;
  readonly last_event: string;
  readonly last_event_value: string;
  readonly title?: string | null;
  readonly description?: string | null;
  readonly labels?: LabelsAgg[] | null;
  readonly geographical_extents?: GeographicalExtentsAgg[] | null;
  readonly temporal_extents?: TemporalExtentsAgg[] | null;
  readonly relations?: RelationsAgg[] | null;
  readonly sources?: SourceAgg[] | null;
  readonly identities?: Identity[] | null;
}

export interface RelationsAgg {
  readonly predicate_id: string;
  readonly predicate_type: IdentityType;
  readonly object_id: string;
  readonly object_type: IdentityType;
}

export interface LabelsAgg {
  readonly type: LabelType;
  readonly label: string;
  readonly language: string;
  readonly transliteration: string;
  readonly is_preferred: boolean;
  readonly id?: string;
}

export interface SourceAgg {
  readonly reference: string;
  readonly id?: string;
}

export interface GeographicalExtentsAgg {
  readonly center: string;
  readonly shape: string;
  readonly certainty: string;
  readonly precision: string;
  readonly id?: string;
}

export interface TemporalExtentsAgg {
  readonly start_min: number;
  readonly start_max: number;
  readonly start_precision: number | null;
  readonly start_certainty: number | null;
  readonly end_min: number;
  readonly end_max: number;
  readonly end_precision: number | null;
  readonly end_certainty: number | null;
  readonly id?: string;
}
