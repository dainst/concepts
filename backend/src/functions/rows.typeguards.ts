// generated with script/creates-typeguards.ts

import {Identity, IdentityType, LabelType, Relation} from 'common/interfaces/concept';
import {ConceptRow, LabelsAgg, SourceAgg, GeographicalExtentsAgg, TemporalExtentsAgg} from '../interfaces/concept-row';
import {isIdentity, isRelation} from 'common/functions/concept.typeguards';
import {isIdentityType, isLabelType} from 'common/functions/constants.typeguards';

export const isConceptRow = (thing: unknown): thing is ConceptRow =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('id' in thing)
	&& (typeof thing.id === 'string')
	&& ('type' in thing)
	&& (isIdentityType(thing.type))
	&& ('domain' in thing)
	&& (typeof thing.domain === 'string')
	&& ('last_event' in thing)
	&& (typeof thing.last_event === 'string')
	&& ('last_event_value' in thing)
	&& (typeof thing.last_event_value === 'string')
	&& ((!('title' in thing)) || ('title' in thing && (typeof thing.title === 'string') || (thing.title == null)))
	&& ((!('description' in thing)) || ('description' in thing && (typeof thing.description === 'string') || (thing.description == null)))
	&& ((!('labels' in thing)) || ('labels' in thing && (Array.isArray(thing.labels) && thing.labels.every(isLabelsAgg)) || (thing.labels == null)))
	&& ((!('geographical_extents' in thing)) || ('geographical_extents' in thing && (Array.isArray(thing.geographical_extents) && thing.geographical_extents.every(isGeographicalExtentsAgg)) || (thing.geographical_extents == null)))
	&& ((!('temporal_extents' in thing)) || ('temporal_extents' in thing && (Array.isArray(thing.temporal_extents) && thing.temporal_extents.every(isTemporalExtentsAgg)) || (thing.temporal_extents == null)))
	&& ((!('relations' in thing)) || ('relations' in thing && (Array.isArray(thing.relations) && thing.relations.every(isRelation)) || (thing.relations == null)))
	&& ((!('sources' in thing)) || ('sources' in thing && (Array.isArray(thing.sources) && thing.sources.every(isSourceAgg)) || (thing.sources == null)))
	&& ((!('identities' in thing)) || ('identities' in thing && (Array.isArray(thing.identities) && thing.identities.every(isIdentity)) || (thing.identities == null)));

export const isLabelsAgg = (thing: unknown): thing is LabelsAgg =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('type' in thing)
	&& (isLabelType(thing.type))
	&& ('label' in thing)
	&& (typeof thing.label === 'string')
	&& ('language' in thing)
	&& (typeof thing.language === 'string')
	&& ('transliteration' in thing)
	&& (typeof thing.transliteration === 'string')
	&& ('is_preferred' in thing)
	&& (typeof thing.is_preferred === 'boolean')
	&& ((!('id' in thing)) || ('id' in thing && typeof thing.id === 'string'));

export const isSourceAgg = (thing: unknown): thing is SourceAgg =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('reference' in thing)
	&& (typeof thing.reference === 'string')
	&& ((!('id' in thing)) || ('id' in thing && typeof thing.id === 'string'));

export const isGeographicalExtentsAgg = (thing: unknown): thing is GeographicalExtentsAgg =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('center' in thing)
	&& (typeof thing.center === 'string')
	&& ('shape' in thing)
	&& (typeof thing.shape === 'string')
	&& ('certainty' in thing)
	&& (typeof thing.certainty === 'string')
	&& ('precision' in thing)
	&& (typeof thing.precision === 'string')
	&& ((!('id' in thing)) || ('id' in thing && typeof thing.id === 'string'));

export const isTemporalExtentsAgg = (thing: unknown): thing is TemporalExtentsAgg =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('start_min' in thing)
	&& (typeof thing.start_min === 'number')
	&& ('start_max' in thing)
	&& (typeof thing.start_max === 'number')
	&& ('start_precision' in thing)
	&& ((typeof thing.start_precision === 'number') || (thing.start_precision == null))
	&& ('start_certainty' in thing)
	&& ((typeof thing.start_certainty === 'number') || (thing.start_certainty == null))
	&& ('end_min' in thing)
	&& (typeof thing.end_min === 'number')
	&& ('end_max' in thing)
	&& (typeof thing.end_max === 'number')
	&& ('end_precision' in thing)
	&& ((typeof thing.end_precision === 'number') || (thing.end_precision == null))
	&& ('end_certainty' in thing)
	&& ((typeof thing.end_certainty === 'number') || (thing.end_certainty == null))
	&& ((!('id' in thing)) || ('id' in thing && typeof thing.id === 'string'))
