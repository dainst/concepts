// generated with script/creates-typeguards.ts

import {
  ConceptAbstract,
  RelatedConcept,
  LabelledConcept,
  GeographicalConcept,
  TemporalConcept,
  LastEvent,
  Identity,
  Concept,
  RelationSet,
  RelationWithOutSubject,
  Relation,
  Source,
  Label,
  TemporalBound,
  TemporalExtent,
  GeographicalExtent,
  ResolvedIdentity
} from '../interfaces/concept';
import {isIdentityType, isLabelType, isPreferredLabels} from './constants.typeguards';
import {isConceptHistoryEventType} from './concept-history.typeguards';

export const isConceptAbstract = (thing: unknown): thing is ConceptAbstract =>
  (isPreferredLabels(thing))
	&& ('id' in thing)
	&& (typeof thing.id === 'string');

export const isRelatedConcept = (thing: unknown): thing is RelatedConcept =>
  (isConceptAbstract(thing))
	&& ('relations' in thing)
	&& (Array.isArray(thing.relations))
	&& (thing.relations.every(isRelationSet));

export const isLabelledConcept = (thing: unknown): thing is LabelledConcept =>
  (isConceptAbstract(thing))
	&& ('labels' in thing)
	&& (Array.isArray(thing.labels))
	&& (thing.labels.every(isLabel));

export const isGeographicalConcept = (thing: unknown): thing is GeographicalConcept =>
  (isConceptAbstract(thing))
	&& ('geographicalExtents' in thing)
	&& (Array.isArray(thing.geographicalExtents))
	&& (thing.geographicalExtents.every(isGeographicalExtent));

export const isTemporalConcept = (thing: unknown): thing is TemporalConcept =>
  (isConceptAbstract(thing))
	&& ('temporalExtends' in thing)
	&& (Array.isArray(thing.temporalExtends))
	&& (thing.temporalExtends.every(isTemporalExtent));

export const isLastEvent = (thing: unknown): thing is LastEvent =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('type' in thing)
	&& ((typeof thing.type === 'string' && isConceptHistoryEventType(thing.type)))
	&& ((!('value' in thing)) || ('value' in thing && typeof thing.value === 'string'));

export const isIdentity = (thing: unknown): thing is Identity =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('id' in thing)
	&& (typeof thing.id === 'string')
	&& ('type' in thing)
	&& ((typeof thing.type === 'string' && isIdentityType(thing.type)))
	&& ((!('conceptId' in thing)) || ('conceptId' in thing && typeof thing.conceptId === 'string'));

export const isResolvedIdentity = (thing: unknown): thing is ResolvedIdentity =>
  (typeof thing === 'object')
  && (thing != null)
  && ('id' in thing)
  && (typeof thing.id === 'string')
  && ('type' in thing)
  && ((typeof thing.type === 'string' && isIdentityType(thing.type)))
  && ('conceptId' in thing && typeof thing.conceptId === 'string');


export const isConcept = (thing: unknown): thing is Concept =>
  (isConceptAbstract(thing))
	&& ('domain' in thing)
	&& (typeof thing.domain === 'string')
	&& ((!('identities' in thing)) || ('identities' in thing && Array.isArray(thing.identities) && thing.identities.every(isIdentity)))
	&& ((!('temporalExtents' in thing)) || ('temporalExtents' in thing && Array.isArray(thing.temporalExtents) && thing.temporalExtents.every(isTemporalExtent)))
	&& ((!('geographicalExtents' in thing)) || ('geographicalExtents' in thing && Array.isArray(thing.geographicalExtents) && thing.geographicalExtents.every(isGeographicalExtent)))
	&& ((!('labels' in thing)) || ('labels' in thing && Array.isArray(thing.labels) && thing.labels.every(isLabel)))
	&& ((!('relations' in thing)) || ('relations' in thing && Array.isArray(thing.relations) && thing.relations.every(isRelationSet)))
	&& ((!('lastEvent' in thing)) || ('lastEvent' in thing && isLastEvent(thing.lastEvent)))
	&& ((!('sources' in thing)) || ('sources' in thing && Array.isArray(thing.sources) && thing.sources.every(isSource)));

export const isRelationSet = (thing: unknown): thing is RelationSet =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('relation' in thing)
	&& (isIdentity(thing.relation))
	&& ('objects' in thing)
	&& (Array.isArray(thing.objects))
	&& (thing.objects.every(isIdentity));

export const isRelationWithOutSubject = (thing: unknown): thing is RelationWithOutSubject =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('predicate' in thing)
	&& (isIdentity(thing.predicate))
	&& ('object' in thing)
	&& (isIdentity(thing.object));

export const isRelation = (thing: unknown): thing is Relation =>
  (isRelationWithOutSubject(thing))
	&& ('subject' in thing)
	&& (isIdentity(thing.subject));

export const isSource = (thing: unknown): thing is Source =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('reference' in thing)
	&& (typeof thing.reference === 'string')
	&& ((!('id' in thing)) || ('id' in thing && typeof thing.id === 'string'));

export const isLabel = (thing: unknown): thing is Label =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('type' in thing)
	&& ((typeof thing.type === 'string' && isLabelType(thing.type)))
	&& ('label' in thing)
	&& (typeof thing.label === 'string')
	&& ('language' in thing)
	&& (typeof thing.language === 'string')
	&& ('transliteration' in thing)
	&& (typeof thing.transliteration === 'string')
	&& ((!('id' in thing)) || ('id' in thing && typeof thing.id === 'string'));

export const isTemporalBound = (thing: unknown): thing is TemporalBound =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('precision' in thing)
	&& ((typeof thing.precision === 'number') || (thing.precision == null))
	&& ('certainty' in thing)
	&& ((typeof thing.certainty === 'number') || (thing.certainty == null))
	&& ('min' in thing)
	&& (typeof thing.min === 'number')
	&& ('max' in thing)
	&& (typeof thing.max === 'number');

export const isTemporalExtent = (thing: unknown): thing is TemporalExtent =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('start' in thing)
	&& (isTemporalBound(thing.start))
	&& ('end' in thing)
	&& (isTemporalBound(thing.end))
	&& ((!('id' in thing)) || ('id' in thing && typeof thing.id === 'string'));

export const isGeographicalExtent = (thing: unknown): thing is GeographicalExtent =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('center' in thing)
	&& (typeof thing.center === 'string')
	&& ('shape' in thing)
	&& ((typeof thing.shape === 'string') || (thing.shape == null))
	&& ('certainty' in thing)
	&& (typeof thing.certainty === 'number')
	&& ('precision' in thing)
	&& (typeof thing.precision === 'number')
	&& ((!('id' in thing)) || ('id' in thing && typeof thing.id === 'string'))
