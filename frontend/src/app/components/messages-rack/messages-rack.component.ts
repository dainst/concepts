import {Component, inject} from '@angular/core';
import {MessageService} from '../../services/message.service';
import {Message} from '../message/message';

@Component({
  selector: 'message-rack',
  imports: [Message],
  templateUrl: './messages-rack.component.html',
  styleUrl: './messages-rack.component.css'
})
export class MessagesRack {
  protected readonly es = inject(MessageService);
  protected focussedMsg: number = -1;

  focus(index: number): void {
    if (this.focussedMsg === index) {
      this.focussedMsg = -1;
      return;
    }
    this.focussedMsg = index;
  }
}
