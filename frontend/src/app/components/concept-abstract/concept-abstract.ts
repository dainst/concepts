import {Component, computed, signal} from '@angular/core';
import {ConceptViewComponent} from '../concept-view';
import {TitlePipe} from '../../pipes/title-pipe';
import {AsyncPipe, JsonPipe} from '@angular/common';
import {NgbAlert, NgbTooltip} from '@ng-bootstrap/ng-bootstrap';
import {RouterLink} from '@angular/router';
import {MarkdownPipe} from '../../pipes/markdown-pipe';
import {IdentityLinkPipe} from '../../pipes/identity-link-pipe';
import {Relation} from 'concepts-common/interfaces/concept';
import {RelationDetails} from '../relation-details/relation-details.component';

@Component({
  selector: 'app-concept-abstract',
  imports: [
    TitlePipe,
    AsyncPipe,
    NgbAlert,
    RouterLink,
    MarkdownPipe,
    IdentityLinkPipe,
    JsonPipe,
    NgbTooltip,
    RelationDetails
  ],
  templateUrl: './concept-abstract.html',
  styleUrl: './concept-abstract.css'
})
export class ConceptAbstract extends ConceptViewComponent {
  readonly openedDetails = signal<number>(-1);
  readonly relationsGrouped = computed(() =>
    Object.entries(
      (this.concept().relations || [])
        .reduce((agg: {[p: string]: Relation[]}, r) => {
          console.log(agg, r);
          if (!(r.predicate in agg)) agg[r.predicate] = [];
          agg[r.predicate].push(r);
          return agg;
        }, {})
    )
      .map(([relationId, relations]) => ({relationId, relations}))
  );

  protected openDetails($index: number): void {
    this.openedDetails.set($index);
  }
}
