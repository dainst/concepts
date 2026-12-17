import {Component, computed, input, output} from '@angular/core';
import {NgbAlert} from '@ng-bootstrap/ng-bootstrap';
import {AppMessage, AppMessageType, appMessageTypes} from '../../interfaces/error';
import {messageTexts} from '../../functions/message-text';

const alertType = (mt: AppMessageType): string => {
  if (appMessageTypes[mt] > 0) return 'danger';
  return 'success';
};

@Component({
  selector: 'message',
  imports: [
    NgbAlert
  ],
  templateUrl: './message.html',
  styleUrl: './message.css'
})
export class Message {
  readonly msg = input.required<AppMessage>();
  readonly msgTitle =
    computed(() => messageTexts[this.msg().type]);
  readonly msgAlertType = computed(() => alertType(this.msg().type));
  readonly closed = output();
  readonly showDebug = input<Boolean>(false);
}
