import {Concept, Relation, RelationOrigin} from 'common/interfaces/concept';
import {ApiError} from '../classes/api-error';

type ConceptItem = {
  [K in keyof Concept]-?: NonNullable<Concept[K]> extends readonly unknown[] ? K : never
}[keyof Concept];

type ConceptItemType<K extends ConceptItem> = NonNullable<Concept[K]>[number];

export const getItemId = (thing: object): string =>
  ('id' in thing) ? String(thing.id) : '';

export const compareRelationOrigins = (r1: RelationOrigin, r2: RelationOrigin): boolean =>
  r1.subject.type === r2.subject.type
  && r1.subject.id === r2.subject.id
  && r1.predicate.type === r2.predicate.type
  && r1.predicate.id === r2.predicate.id
  && r1.object.type === r2.object.type
  && r1.object.id === r2.object.id;

export const conceptItemDiff = <T extends ConceptItem>(type: T, c1: Concept, c2: Concept): ConceptItemType<T>[] => {
  const itemList1: ConceptItemType<T>[] = (Array.isArray(c1[type]) ? c1[type] : []);
  const itemList2: ConceptItemType<T>[] = (Array.isArray(c2[type]) ? c2[type] : []);
  return itemList1
    .filter(itemInC1 => !itemList2.find(itemInC2 => getItemId(itemInC1) === getItemId(itemInC2)));
};

export const unpackRelations = (c: Concept): RelationOrigin[] => {
  const relations = c.relations;
  if (typeof relations === "undefined") throw new ApiError('invalid-data', [c.id, 'relations']);
  if (relations.filter(r => !r.origin).length) throw new ApiError('invalid-data', [c.id, 'relations']);
  return relations
    .flatMap(r => r.origin || []);
}

export const relationsDiff = (c1: Concept, c2: Concept): RelationOrigin[] => {
  const itemList1= unpackRelations(c1);
  const itemList2= unpackRelations(c2);
  return itemList1
    .filter(itemInC1 => !itemList2.find(itemInC2 => compareRelationOrigins(itemInC1, itemInC2)));
};
