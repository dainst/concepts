import {
  Concept,
  GeographicalExtent, Identity,
  Label, LastEvent,
  RelationSet, Source,
  TemporalExtent
} from 'common/interfaces/concept';
import {
  ConceptRow, GeographicalExtentsAgg,
  LabelsAgg, RelationsAgg, SourceAgg, TemporalExtentsAgg
} from '../interfaces/concept-row';
import {isConceptHistoryEventType} from 'common/functions/concept-history.typeguards';


const convertRelationAgg = (cell: RelationsAgg[]): RelationSet[] => cell
  .reduce(
    (relationSets: RelationSet[], relation: RelationsAgg): RelationSet[] => {
      const predicateIndex = relationSets
        .findIndex(p => (p.relation.id === relation.predicate_id && p.relation.type === relation.predicate_type));
      if (predicateIndex === -1) {
        relationSets.push({
          objects: [{
            id: relation.object_id,
            type: relation.object_type,
            conceptId: relation.
          }],
          relation: {
            id: relation.predicate_id,
            type: relation.predicate_type
          }
        });
      } else {
        relationSets[predicateIndex].objects.push({
          id: relation.object_id,
          type: relation.object_type
        });
      }
      return relationSets;
    },
    <RelationSet[]>[]
  );

const convertSourceAgg = (cell: SourceAgg): Source => ({
  reference: cell.reference,
  ...{id: cell.id}
});

const convertLabel = (cell: LabelsAgg): Label => ({
  label: cell.label,
  language: cell.language,
  transliteration: cell.transliteration,
  type: cell.type,
  ...{id: cell.id}
});

const convertGeographicalExtent = (cell: GeographicalExtentsAgg): GeographicalExtent => ({
  center: cell.center,
  shape: cell.shape,
  certainty: parseFloat(cell.certainty),
  precision: parseFloat(cell.precision),
  ...{id: cell.id}
});

const convertTemporalExtent = (cell: TemporalExtentsAgg): TemporalExtent => ({
  start: {
    precision: cell.start_precision,
    certainty: cell.start_certainty,
    min: cell.start_min,
    max: cell.start_max
  },
  end: {
    precision: cell.end_precision,
    certainty: cell.end_certainty,
    min: cell.end_min,
    max: cell.end_max
  },
  ...{id: cell.id}
});

// convert the flatish structure a db query returns to the be/fe data interchange object
// TODO later, if structures are more final we form the correct JSON syntax already with SQL command for more effectivity
// TODO remove includeLabels as a parameter and treat title as proper shard
export const convertConceptRow  = (row: ConceptRow): Concept => {
  const id = row.id;

  const lastEvent: LastEvent|undefined = isConceptHistoryEventType(row.last_event) ? {type: row.last_event} : undefined;
  if (lastEvent && row.last_event_value && typeof row.last_event_value === 'string') {
    lastEvent.value = row.last_event_value;
  }

  const domain = row.domain;

  const labels: Label[] = (row.labels ?? []).map(convertLabel);

  // TODO distinguish between is not geographical at all and has no coordinates
  const geographicalExtents: GeographicalExtent[] = (row.geographical_extents ?? []).map(convertGeographicalExtent);

  // TODO distinguish between is not temporal at all and has no coordinates
  const temporalExtents: TemporalExtent[] = (row.temporal_extents ?? []).map(convertTemporalExtent);

  const relations: RelationSet[] = row.relations ? convertRelationAgg(row.relations) : [];

  const title = row.title ?? '';
  const description = row.description ?? '';

  const sources: Source[] = (row.sources || []).map(convertSourceAgg);

  const identities: Identity[] = row.identities || [];

  return  {
    id,
    domain,
    lastEvent,
    ...(title.length && {title}),
    ...(title.length && {description}),
    ...(labels.length && {labels}),
    ...(relations.length && {relations}),
    ...(geographicalExtents.length && {geographicalExtents}),
    ...(temporalExtents.length && {temporalExtents}),
    ...(sources.length && {sources}),
    ...(identities.length && {identities})
  };
};
