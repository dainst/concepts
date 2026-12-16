import {Identity, IdentityType, LabelType, Relation} from 'common/interfaces/concept';


export interface ConceptRow {
  readonly concept_id: string;
  readonly id: string;
  readonly type: IdentityType;
  readonly domain: string;
  readonly last_event: string;
  readonly last_event_value: string;
  readonly title?: string | null;
  readonly description?: string | null;
  readonly labels?: LabelsAgg[] | null;
  readonly geographical_extents?: GeographicalExtentsAgg[] | null;
  readonly temporal_extents?: TemporalExtentsAgg[] | null;
  readonly relations?: Relation[] | null;
  readonly sources?: SourceAgg[] | null;
  readonly identities?: Identity[] | null;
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
