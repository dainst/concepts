import {Injectable} from '@nestjs/common';
import {Concept, ConceptId} from 'common/interfaces/concept';
import {ApiError} from '../../classes/api-error';
import {uuidv5} from '../../functions/uuid';

const getUpdate = (conceptId: ConceptId): Concept => ({
  id: {
    id: 'g001',
    type: 'geonames'
  },
  domain: 'test',
  labels: [
    {
      label: 'Utopia',
      language: 'deu',
      transliteration: '',
      type: 'title',
      id: '01a23145-9ae2-70cd-b897-22e370100890'
    },
    {
      label: ' optima re publica',
      language: 'lat',
      transliteration: '',
      type: 'description',
      id: '01a23145-9b06-7cd1-9406-95d1692b3847'
    },
    {
      label: "Île d'Utopie",
      language: 'fra',
      transliteration: '',
      type: 'title',
      id: uuidv5("Île d'Utopie")
    }
  ]
}); // TODO remove dummy function

@Injectable()
export class UpdateService {
  async update(conceptId: ConceptId): Promise<Concept> {
    if (conceptId.type !== 'geonames') throw new ApiError('no-update-path'); // TODO implement meaningful check
    return getUpdate(conceptId);
  }
}
