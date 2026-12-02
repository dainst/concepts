import {Concept} from 'common/interfaces/concept';


function removeIds(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(removeIds);
  }

  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key]) => key !== 'id')
        .map(([key, val]) => [key, removeIds(val)])
    );
  }

  return value;
}

// TODO wanted: meaningful comparism function
export const compareConcepts = (c1: Concept, c2: Concept): boolean =>
  JSON.stringify(removeIds(c1)) === JSON.stringify(removeIds(c2));
