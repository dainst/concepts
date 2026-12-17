import {Pipe, PipeTransform} from '@angular/core';
import {Identity} from 'concepts-common/interfaces/concept';

const getLink = (id: Identity): string | null => {
  switch (id.type) {
    case 'concepts':
      return `concept/${id.type}/${id.id}`;
    case 'chronOntology':
    case 'iDai.gazetteer':
    case 'iDai.thesauri':
    case 'olo':
    case 'language':
    case 'skos':
    case 'owl':
    case 'rdfs':
      return null;
    case 'url':
      return id.id;
    case 'pleiades':
      return `https://pleiades.stoa.org/places/${id.id}`;
    case 'geonames':
      return `https://www.geonames.org/${id.id}`;
    case 'gnd':
      return `https://d-nb.info/gnd/${id.id}`;
    case 'arachne':
      return `https://arachne.dainst.org/${id.id}`;
    case 'iso639_1':
      return 'https://www.bib-bvb.de/web/kkb-online/rda-sprachencode-nach-iso-639';
    case 'iso639_2':
      return `https://www.loc.gov/standards/iso639-2/php/code_list.php`;
    case 'iso639_3':
      return `https://iso639-3.sil.org/code/${id.id}`;
  }
};

@Pipe({
  name: 'identityLink'
})
export class IdentityLinkPipe implements PipeTransform {
  transform(id: Identity): string {
    const link = getLink(id);
    const label = `${id.type}/${id.id}`;
    if (!link) return label;
    return `<a href="${link}" target="_blank">${label}</a>`;
  }
}
