import {Component, ElementRef, inject, input, model, signal, ViewChild} from '@angular/core';
import {FormValueControl} from '@angular/forms/signals';
import {AsyncPipe} from '@angular/common';
import {NgbHighlight, NgbTypeahead, NgbTypeaheadSelectItemEvent} from '@ng-bootstrap/ng-bootstrap';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
  debounceTime,
  distinctUntilChanged,
  map,
  Observable,
  OperatorFunction,
  switchMap,
  tap
} from 'rxjs';
import {BackendService} from '../../services/backend.service';
import {ConceptSelector} from 'concepts-common/interfaces/search';
import {TitleService} from '../../services/title.service';
import {TitlePipe} from '../../pipes/title-pipe';

@Component({
  selector: 'select-concept',
  templateUrl: './select-concept.html',
  imports: [
    NgbHighlight,
    NgbTypeahead,
    ReactiveFormsModule,
    FormsModule,
    TitlePipe,
    AsyncPipe
  ],
  styleUrl: './select-concept.css'
})
export class SelectConcept implements FormValueControl<string> {
  private bs = inject(BackendService);
  private ts = inject(TitleService);
  value = model<string>('');
  searchBase = input<ConceptSelector>({});
  protected searching = signal(false);
  protected selected = signal<string|null>(null);
  @ViewChild('input') input?: ElementRef<HTMLInputElement>;
  private oldValue: string = '';

  protected searchConcept: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      tap(() => this.searching.set(true)),
      switchMap(term=>
        this.bs.search({...this.searchBase(), quickConcept: term, shards: ['title']})
          .pipe(
            map(sr => sr.results
              .map(c => {
                this.ts.set(c);
                return c.id;
              })
            )
          )
      ),
      tap(() => {
        this.searching.set(false);
      })
    );

  protected inputFormatter = (cId: string | undefined): string =>
    !cId ? '' : cId;

  protected async select(event: NgbTypeaheadSelectItemEvent<string>): Promise<void> {
    this.selected.set(event.item);
  }

  protected deselect(): void {
    this.oldValue = this.value();
    this.value.set('');

    setTimeout((): void => {
      this.input?.nativeElement.focus();
    });
  }

  protected reselect(): void {
    this.value.set(this.oldValue);
  }
}
