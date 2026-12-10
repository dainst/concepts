create type id_type as enum (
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
  'arachne'
);

create type label_type as enum (
  'title',
  'description'
);

create table domains (
  id varchar(25) not null primary key
);

create table concepts (
  id text not null,
  domain_id varchar(25) not null,
  foreign key (domain_id)
    references domains (id) deferrable initially immediate,
  primary key (id)
);

create table identities (
  id text not null,
  type id_type not null,
  timestamp timestamp default current_timestamp,
  concept_id text,
  primary key (id, type, concept_id),
  foreign key (concept_id)
    references concepts (id) deferrable initially immediate
);

create table inversions (
  concept1_id text not null,
  concept2_id text not null,
  primary key (concept1_id, concept2_id),
  unique (concept2_id, concept1_id), -- this seems to duplicate primary key, but it had some reason ? TODO check
  foreign key (concept1_id)
    references concepts (id) deferrable initially immediate,
  foreign key (concept2_id)
    references concepts (id) deferrable initially immediate
);

create table domain_roots (
  concept_id text not null,
  domain_id varchar(25) not null,
  primary key (domain_id),
  foreign key (concept_id)
    references concepts (id) deferrable initially immediate,
  foreign key (domain_id)
    references domains (id) deferrable initially immediate
);

create table labels (
  id uuid primary key default uuidv7(),

  concept_id text not null,

  type label_type not null,
  label text,
  language varchar(3) not null, -- ISO 639-3
  transliteration text,
  is_preferred boolean,

  foreign key (concept_id)
    references concepts (id) deferrable initially immediate,

  constraint l_unique_id_concept unique(id, concept_id)
);

create table geographical_extents (
  id uuid primary key default uuidv7(),

  concept_id text not null,

  center geography(Point, 4326) not null,
  shape geometry(Multipolygon, 4326),
  certainty smallint check (certainty between 0 and 100),
  precision smallint check (precision between 0 and 100),

  foreign key (concept_id)
    references concepts (id) deferrable initially immediate,

  constraint ge_unique_id_concept unique(id, concept_id)
);

create table temporal_extents (
  id uuid primary key default uuidv7(),

  concept_id text not null,

  start_min bigint,
  start_max bigint,
  end_min bigint,
  end_max bigint,
  start_precision smallint check (start_precision between 0 and 100),
  end_precision smallint check (end_precision between 0 and 100),
  start_certainty smallint check (start_certainty between 0 and 100),
  end_certainty smallint check (end_certainty between 0 and 100),

  foreign key (concept_id)
    references concepts (id) deferrable initially immediate,

  constraint te_unique_id_concept unique(id, concept_id)
);

create table sources (
  id uuid primary key default uuidv7(),

  concept_id text not null,

  reference text,

  foreign key (concept_id)
    references concepts (id) deferrable initially immediate,

  constraint s_unique_id_concept unique(id, concept_id)
);

create table relations (
  subject_id text not null,
  subject_type id_type not null,
  predicate_id text not null,
  predicate_type id_type not null,
  object_id text not null,
  object_type id_type not null,

  primary key (
    subject_id,
    subject_type,
    predicate_id,
    predicate_type,
    object_id,
    object_type
  )
);

create table users (
  name text not null,
  email text not null primary key
);

create type concept_history_event_type as enum (
  'create',
  'set-status',
  'edit',
  'change-domain',
  'delete',
  'merge',
  'replace',
  'duplicate'
);

create table concept_history (
  id uuid primary key default uuidv7(),

  concept_id text not null,

  user_email text not null,

  timestamp timestamp default current_timestamp,

  event concept_history_event_type not null,
  value text,
  comment text,

  foreign key (user_email)
    references users (email),
  foreign key (concept_id)
    references concepts (id) deferrable initially immediate
);

create table meta (
  key varchar(255) not null primary key,
  val text
);



insert into users (name, email) values ('importer', '@importer');
insert into meta (key, val) values ('schema-version', '0.6.0');


create index labels_label_trgm_idx on labels using gin (label gin_trgm_ops);
create index labels_concept_id_type_idx on labels (concept_id);
create index geographical_extents_concept_id_type_idx on geographical_extents (concept_id);
create index temporal_extents_concept_id_type_idx on temporal_extents (concept_id);
create index relations_object_id_type_idx on relations (object_id, object_type);
create index concept_history_latest_idx on concept_history (concept_id, timestamp desc) include (event);