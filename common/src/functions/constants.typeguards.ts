import {IdentityType, idTypes, LabelType, labelTypes, PreferredLabels} from '../interfaces/concept';

export const isLabelType = (thing: unknown): thing is LabelType =>
  (typeof thing === 'string') && (labelTypes as readonly string[]).includes(thing);

export const isIdentityType = (thing: unknown): thing is IdentityType =>
  (typeof thing === 'string') && (idTypes as readonly string[]).includes(thing);

export const isPreferredLabels = (thing: unknown): thing is PreferredLabels =>
  (typeof thing === 'object')
  && (thing != null)
  && Object.entries(thing)
    .every(([key, val]) => (!isLabelType(key) || typeof val == 'string'));

export const isIdentityTypes = (thing: unknown): thing is IdentityType[] =>
  Array.isArray(thing)
  && thing.every(isIdentityType);
