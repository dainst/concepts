import {ConceptHistoryEventType} from './concept-history';

export const labelTypes = [
  'title',
  'description'
] as const;

export type LabelType = typeof labelTypes[number];

export const conceptTypes = [
  'concepts',
  'chronOntology',
  'iDai.gazetteer',
  'iDai.thesauri',
  'olo',
  'url',
  'pleiades',
  'geonames',
  'skos',
  'owl',
  'rdfs',
  'language',
  'gnd',
  'arachne',
  'iso639_1',
  'iso639_2',
  'iso639_3'
] as const;

export type IdentityType = typeof conceptTypes[number];

export type ConceptId = string;

export type PreferredLabels = {
  readonly [type in LabelType]?: string;
};

export interface ConceptAbstract extends PreferredLabels {
  readonly id: ConceptId;
}

export interface RelatedConcept extends ConceptAbstract {
  readonly relations: RelationSet[];
}

export interface LabelledConcept extends ConceptAbstract {
  readonly labels: Label[];
}

export interface GeographicalConcept extends ConceptAbstract {
  readonly geographicalExtents: GeographicalExtent[];
}

export interface TemporalConcept extends ConceptAbstract {
  readonly temporalExtends: TemporalExtent[];
}

export interface LastEvent {
  type: ConceptHistoryEventType;
  value?: string;
}

export interface Identity {
  readonly id: string;
  readonly type: IdentityType;
  readonly conceptId?: string;
}

export interface Concept extends ConceptAbstract {
  readonly domain: string;
  readonly identities?: Identity[]; // TODO x is it optional?
  readonly temporalExtents?: TemporalExtent[];
  readonly geographicalExtents?: GeographicalExtent[];
  readonly labels?: Label[];
  readonly relations?: RelationSet[];
  readonly lastEvent?: LastEvent;
  readonly sources?: Source[];
}

export interface RelationSet { // TODO better naming of properties, maybe remove this at all?
  readonly relation: Identity;
  readonly objects: RelationSetObject[];
}

export interface RelationSetObject extends Identity {
  readonly relationId?: string;
}

export interface RelationWithOutSubject {
  readonly predicate: Identity;
  readonly object: Identity;
}

export interface Relation extends RelationWithOutSubject {
  readonly subject: Identity;
}

export interface Source {
  readonly reference: string;
  readonly id?: string;
}

export interface Label {
  readonly type: LabelType;
  readonly label: string;
  readonly language: string;
  readonly transliteration: string;
  readonly id?: string;
}

export interface TemporalBound {
  readonly precision: number | null;
  readonly certainty: number | null;
  readonly min: number;
  readonly max: number;
}

export interface TemporalExtent {
  readonly start: TemporalBound;
  readonly end: TemporalBound;
  readonly id?: string;
}

export interface GeographicalExtent {
  readonly center: string;
  readonly shape: string | null;
  readonly certainty: number;
  readonly precision: number;
  readonly id?: string;
}
