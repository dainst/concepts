import {inject, Pipe, PipeTransform} from '@angular/core';
import {TitleService} from '../services/title.service';
import {ConceptId, Identity} from 'concepts-common/interfaces/concept';
import {map, Observable} from 'rxjs';
import {isIdentity} from 'concepts-common/functions/concept.typeguards';


@Pipe({
  name: 'title'
})
export class TitlePipe implements PipeTransform {
  private readonly ts = inject(TitleService);
  transform(id: Identity | ConceptId): Observable<string> {
    return this.ts.get$(isIdentity(id) ? id : {id, type: 'concepts'})
      .pipe(map(c => c.title || c.id));
  }
}
