import {Concept} from 'common/interfaces/concept';

export const testDataConcepts: {[id: string]:  Concept} = {
  importDatasetV1: {
    'id': {
      'id': 'g001',
      'type': 'geonames'
    },
    'domain': 'test',
    'title': 'Utopia',
    'description': ' optima re publica',
    'labels': [
      {
        'label': 'Utopia',
        'language': 'deu',
        'transliteration': '',
        'type': 'title',
        'id': '01a23145-9ae2-70cd-b897-22e370100890'
      },
      {
        'label': ' optima re publica',
        'language': 'lat',
        'transliteration': '',
        'type': 'description',
        'id': '01a23145-9b06-7cd1-9406-95d1692b3847'
      }
    ],
    'relations': [
      {
        'objects': [
          {
            'id': 'c001',
            'type': 'concepts'
          }
        ],
        'relation': {
          'id': 'hasSource',
          'type': 'concepts'
        }
      }
    ]
  },
  adaptedDataset: {
    'id': {
      'id': 'c001',
      'type': 'concepts'
    },
    'domain': 'test'
  },
  importDatasetV2: {
    id: {
      id: 'g001',
      type: 'geonames'
    },
    domain: 'test',
    title: 'Utopia',
    description: ' optima re publica',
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
        label: 'Île d\'Utopie',
        language: 'fra',
        transliteration: '',
        type: 'title',
        id: '3fcd2a3a-33a9-5729-9422-0947cfcb07c2'
      },
    ],
    lastEvent: {
      type: "edit",
    },
  },
  diffBetweenV1andV2ImportDataset: {
    id: {
      id: 'g001',
      type: 'geonames'
    },
    domain: 'test',
    labels: [],
    relations: [],
    sources: [],
    temporalExtends: [],
    geographicalExtends: []
  }
} as const;
