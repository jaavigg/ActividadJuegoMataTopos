import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatatoposComponent } from "./components/matatopos/matatopos";

@Component({
  selector: 'app-root',
  imports: [ MatatoposComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MataTopos');
}
