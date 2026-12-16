import {uuidv7} from './uuid';
import {
  Concept,
  GeographicalExtent, Identity,
  Label,
  Relation, Source,
  TemporalExtent
} from 'common/interfaces/concept';
import {ConceptHistoryEventType} from 'common/interfaces/concept-history';
import {SqlCommand, SqlCommandWithId} from '../interfaces/sql';

export const insertSql = {
  concept: (concept: Concept | null): SqlCommandWithId =>
    [
      `insert into concepts (
        id, type, domain_id
      ) values ($1, $2, $3)
      on conflict (id, type) do update set
        domain_id = EXCLUDED.domain_id`,
      concept?.id || uuidv7(),
      concept?.domain || 'default'
    ],

  label: (
    conceptId: string,
    label: Label
  ): SqlCommandWithId => [
    `insert into
      labels (
        id,
        concept_id,
        type,
        label,
        language,
        transliteration
      ) values ($1, $2, $3, $4, $5, $6)
      on conflict (id, concept_id, concept_type) do update set
        type = EXCLUDED.type,
        label = EXCLUDED.label,
        language = EXCLUDED.language,
        transliteration = EXCLUDED.transliteration
      `,
      label.id ?? uuidv7(),
      conceptId,
      label.type,
      label.label,
      label.language,
      label.transliteration
  ],

  conceptHistory: (
    conceptId: string,
    eventType: ConceptHistoryEventType,
    userEmail: string,
    value: string | null = null,
    comment: string | null = null
  ): SqlCommandWithId => [
    `insert into
      concept_history (id, concept_id, event, value, comment, user_email)
    values ($1, $2, $3, $4, $5, $6)`,
    uuidv7(),
    conceptId,
    eventType,
    value,
    comment,
    userEmail
  ],

  snapshot: (
    eventId: string,
    concept: Concept,
    formatVersion: number
  ): SqlCommand => [
    `insert into app_concept_snapshots (event_id, format_version, snapshot) values ($1, $2, $3)`,
    eventId,
    formatVersion,
    JSON.stringify(concept)
  ],

  geographicalExtent: (
    conceptId: string,
    ge: GeographicalExtent
  ): SqlCommandWithId => [
    `insert into geographical_extends (
      id,
      concept_id,
      center,
      shape,
      certainty,
      precision
    ) values (
      $1,
      $2,
      ST_GeomFromGeoJSON($4),
      ${!!ge.shape ? 'ST_GeomFromGeoJSON($5)' : '$5'},
      $6,
      $7
    ) on conflict (id, concept_id, concept_type) do update set
      center = EXCLUDED.center,
      shape = EXCLUDED.shape,
      certainty = EXCLUDED.certainty,
      precision = EXCLUDED.precision
    `,
    ge.id ?? uuidv7(),
    conceptId,
    ge.center,
    ge.shape || null,
    ge.certainty,
    ge.precision
  ],

  temporalExtent: (
    conceptId: string,
    te: TemporalExtent
  ): SqlCommandWithId => [
    `insert into temporal_extends (
      id,
      concept_id,
      start_min,
      start_max,
      end_min,
      end_max,
      start_precision,
      end_precision,
      start_certainty,
      end_certainty
    ) values (
      $1,  $2,  $3,  $4,  $5, $6,  $7,  $8,  $9,  $10
    ) on conflict (id, concept_id) do update set
      start_min = EXCLUDED.start_min,
      start_max = EXCLUDED.start_max,
      end_min = EXCLUDED.end_min,
      end_max = EXCLUDED.end_max,
      start_precision = EXCLUDED.start_precision,
      end_precision = EXCLUDED.end_precision,
      start_certainty = EXCLUDED.start_certainty,
      end_certainty = EXCLUDED.end_certainty
    `,
    te.id ?? uuidv7(),
    conceptId,
    te.start.min,
    te.start.max,
    te.start.precision,
    te.start.certainty,
    te.end.min,
    te.end.max,
    te.end.precision,
    te.end.certainty
  ],

  relation: (
    conceptId: string,
    r: Relation
  ): SqlCommandWithId => [ 'TODO X', 'd'
    // `insert into relations (
    //   subject_type, subject_id, predicate_type, predicate_id, object_type, object_id
    // ) values (
    //   $1,  $2,  $3,  $4,  $5, $6
    // ) on conflict do nothing`,
    // conceptId.type,
    // conceptId.id,
    // r.predicate.type,
    // r.predicate.id,
    // r.object.type,
    // r.object.id
  ],

  user: (
    name: string,
    email: string
  ): SqlCommand => [
    `insert into users (
      name, email
    ) values (
      $1,  $2
    ) on conflict do nothing`,
    name,
    email
  ],

  domain: (
    id: string
  ): SqlCommand => [
    `insert into domains (id) values ($1) on conflict do nothing`,
    id
  ],

  domainRoot: (
    id: string,
    conceptId: string
  ): SqlCommand => [
    `insert into domain_roots (domain_id, concept_id) values ($1, $2) on conflict do nothing`, // TODO on conflict do something!
    id,
    conceptId
  ],

  source: (
    conceptId: string,
    source: Source
  ): SqlCommandWithId => [
      `insert into sources (
        id, concept_id, reference
      ) values (
        $1,  $2,  $3
      ) on conflict do nothing`,
      uuidv7(),
      conceptId,
      source.reference
    ],

  identity: (
    conceptId: string,
    identity: Identity
  ): SqlCommand => [
    `insert into identities (
        id, type, concept_id
      ) values (
        $1,  $2,  $3
      ) on conflict do nothing`, // TODO x on conflict ?!
    conceptId,
    identity.type,
    identity.id
  ]
};
