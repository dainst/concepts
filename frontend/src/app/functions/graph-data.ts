import {GraphLink, GraphNode} from '../interfaces/graph';
import {ConceptId, ResolvedIdentity} from 'concepts-common/interfaces/concept';
import {isResolvedIdentity} from 'concepts-common/functions/concept.typeguards';

export const stringifyLinkId = (link: GraphLink): string => {
  const sV = (v: string|number|GraphNode|ResolvedIdentity): string => {
    switch (typeof v) {
      case 'string': return v;
      case 'number': return `##${v}`;
      case 'object': return isResolvedIdentity(v)
        ? v.conceptId
        : v.concept?.id || '';
    }
  };
  return `${sV(link.source)}|${sV(link.relation)}|${sV(link.target)}`;
};


