// generated with script/creates-typeguards.ts

import {Domain} from '../interfaces/domain';

export const isDomain = (thing: unknown): thing is Domain =>
  (typeof thing === 'object')
	&& (thing != null)
	&& ('id' in thing)
	&& (typeof thing.id === 'string')
	&& ('root' in thing)
	&& ((typeof thing.root === 'string') || (thing.root == null))
	&& ((!('warning' in thing)) || ('warning' in thing && thing.warning === true))
	&& ((!('subDomains' in thing)) || ('subDomains' in thing && Array.isArray(thing.subDomains) && thing.subDomains.every(isDomain)))
