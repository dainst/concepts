import {SqlCommand} from '../interfaces/sql';
import {Identity, RelationOrigin} from 'common/interfaces/concept';

export const deleteSql = {
  label: (labelId: string): SqlCommand =>
    [`delete from labels where id = $1`, labelId],
  geographicalExtent: (geId: string): SqlCommand =>
    [`delete from geographical_extents where id = $1`, geId],
  temporalExtent: (geId: string): SqlCommand =>
    [`delete from temporal_extents where id = $1`, geId],
  relation: (r: RelationOrigin): SqlCommand => [
    `delete from relations where
      subject_type = $1 and subject_id = $2 and
      predicate_type = $3 and predicate_id = $4 and
      object_type = $5 and object_id = $6
    `,
    r.subject.type,
    r.subject.id,
    r.predicate.type,
    r.predicate.id,
    r.object.type,
    r.object.id
  ],
  source: (sId: string): SqlCommand =>
    [`delete from sources where id = $1`, sId],
  identity: (i: Identity): SqlCommand =>
    [`delete from identiies where type = $1 and id = $2`, i.type, i.id]
};
