import {computed, Directive, input} from '@angular/core';
import {Concept} from 'concepts-common/interfaces/concept';


@Directive()
export abstract class ConceptViewComponent {
  readonly concept = input.required<Concept>();
  readonly relationsGrouped = computed(() =>
    Object.entries(
      (this.concept().relations || [])
        .reduce((agg: {[p: string]: string[]}, r) => {
          if (!(r.predicate in agg)) agg[r.predicate] = [];
          agg[r.predicate].push(r.object);
          return agg;
        }, {})
    )
  );
}
