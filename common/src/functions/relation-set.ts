import {
  ConceptId,
  Relation,
  RelationSet,
  RelationWithOutSubject, ResolvedIdentity
} from '../interfaces/concept';
import {isIdentity} from './concept.typeguards';

export const unpackRelationSets  = (subject: ResolvedIdentity | ConceptId, rss: RelationSet[]): Relation[] =>
  rss
    .flatMap(unpackRelationSet)
    .map(r => ({
      ...r,
      subject: isIdentity(subject) ? subject: {type: 'concepts', id: subject, conceptId : subject}
    }));

export const unpackRelationSet = (rs: RelationSet): RelationWithOutSubject[] =>
  rs.objects
    .map(object => ({predicate: rs.relation, object}));

export const packRelationSets = (relations: Relation[]|RelationWithOutSubject[]): RelationSet[] => {
  return relations
    .reduce(
      (agg: RelationSet[], r: Relation|RelationWithOutSubject): RelationSet[] => {
        const rso: ResolvedIdentity = {
          id: r.object.id,
          type: r.object.type,
          conceptId: r.object.conceptId
        };
        const entryIndex = agg
          .findIndex((rs: RelationSet): boolean => rs.relation.id === r.predicate.id && rs.relation.type === r.predicate.type);
        if (entryIndex > -1) {
          agg[entryIndex].objects.push(rso);
        } else {
          agg.push({
            objects: [rso],
            relation: r.predicate
          })
        }
        return agg;
      },
      <RelationSet[]>[]
    );
};
