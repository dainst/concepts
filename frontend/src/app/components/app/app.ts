import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {Header} from '../header/header.component';
import {MessagesRack} from '../messages-rack/messages-rack.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, MessagesRack],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
