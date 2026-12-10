import {Identity, IdentityType} from '../interfaces/concept';

export const stringifyId = (i: Identity): string => `${i.type}/${i.id}`;

