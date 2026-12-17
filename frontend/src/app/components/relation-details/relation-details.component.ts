import {Component, input} from '@angular/core';
import {RelationOrigin} from 'concepts-common/interfaces/concept';

@Component({
  selector: 'relation-details',
  imports: [],
  templateUrl: './relation-details.component.html',
  styleUrl: './relation-details.component.css'
})
export class RelationDetails {
  readonly relationOrigin= input.required<RelationOrigin>();
}
