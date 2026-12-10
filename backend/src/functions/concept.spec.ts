import {conceptItemDiff, getItemId} from './concept';
import {Concept} from '../../../common/src/interfaces/concept';

describe("conceptItemDiff", () => {
  it("should substract", () => {
    const c1: Concept = {
      domain: '',
      geographicalExtents: [],
      id: "test/c1",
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
      temporalExtents: []
    };
    const c2: Concept = {
      domain: '',
      geographicalExtents: [],
      id: "test/c1",
      labels: [{
        id: 'l2',
        type: "title",
        label: "",
        language: "",
        transliteration: ""
      }
      ],
      relations: [],
      temporalExtents: []
    };
    const intersection = conceptItemDiff('labels', c1, c2);
    console.log(intersection.map(getItemId))
    expect(intersection.map(getItemId)).toEqual(['l1']);
  });
});
