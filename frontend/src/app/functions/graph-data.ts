import {GraphLink, GraphNode} from '../interfaces/graph';

export const stringifyLinkId = (link: GraphLink): string => {
  const sV = (v: string|number|GraphNode): string => {
    switch (typeof v) {
      case 'string': return v;
      case 'number': return `##${v}`;
      case 'object': return v.id;
    }
  };
  return `${sV(link.source)}|${sV(link.relation)}|${sV(link.target)}`;
};


