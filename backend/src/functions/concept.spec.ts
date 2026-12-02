import {conceptItemDiff, getItemId} from './concept';
import {Concept} from '../../../common/src/interfaces/concept';

describe("conceptItemDiff", () => {
  it("should substract", () => {
    const c1: Concept = {
      domain: '',
      geographicalExtends: [],
      id: {
        id: "c1",
        type: "geonames"
      },
      labels: [{
        id: 'l1',
        type: "title",
        label: "",
        language: "",
        transliteration: ""
      }, {
        id: 'l2',
        type: "title",
        label: "",
        language: "",
        transliteration: ""
      }
      ],
      relations: [],
      temporalExtends: []
    };
    const c2: Concept = {
      domain: '',
      geographicalExtends: [],
      id: {
        id: "c1",
        type: "geonames"
      },
      labels: [{
        id: 'l2',
        type: "title",
        label: "",
        language: "",
        transliteration: ""
      }
      ],
      relations: [],
      temporalExtends: []
    };
    const intersection = conceptItemDiff('labels', c1, c2);
    console.log(intersection.map(getItemId))
    expect(intersection.map(getItemId)).toEqual(['l1']);
  });
});
