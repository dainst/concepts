import {Component, input, output} from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule, ValidationErrors
} from '@angular/forms';
import {Identity, Relation} from 'concepts-common/interfaces/concept';
import {SelectConcept} from '../select-concept/select-concept';
import {isIdentity} from 'concepts-common/functions/concept.typeguards';
import {BootstrapFormValidationDirective} from '../../directives/bootstrap-form-validation';

@Component({
  selector: 'app-edit-relation',
  imports: [
    ReactiveFormsModule,
    SelectConcept,
    BootstrapFormValidationDirective
  ],
  templateUrl: './edit-relation.component.html',
  styleUrl: './edit-relation.component.css'
})
export class EditRelation {
  readonly remove = output<void>();
  readonly form = input.required<
    FormGroup<{
      predicate: FormControl<string>;
      object: FormControl<string>;
    }>
  >();

  private static validConcept
    = (control: AbstractControl<Identity|string>): ValidationErrors | null =>
   isIdentity(control.value) && !!control.value.id && !!control.value.type ? null : {invalidConcept: true};

  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  static value2Form = (fb: NonNullableFormBuilder, r: Relation|undefined = undefined) => {
    return fb.group({
      predicate: [r?.predicate ?? ''],
      object: [r?.object ?? '']
    });
  };

  static form2Value = (
    r: ReturnType<ReturnType<typeof EditRelation.value2Form>['getRawValue']>
  ): Relation =>
    ({
      predicate: r.predicate,
      object: r.object
    });
}
