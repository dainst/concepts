import {Component} from '@angular/core';
import {RelationDetails} from '../relation-details/relation-details.component';
import {RelationOrigin} from 'concepts-common/interfaces/concept';

@Component({
  selector: 'app-page-home',
  imports: [
    RelationDetails
  ],
  templateUrl: './page-home.html',
  styleUrl: './page-home.css'
})
export class PageHome {
  protected rel: RelationOrigin = {
    object: {
      id: 'bla',
      type: 'iDai.thesauri'
    },
    predicate: {
      id: 'relatedTo',
      type: 'iDai.thesauri'
    },
    subject: {
      id: 'bli',
      type: 'concepts'
    }
  };
}
