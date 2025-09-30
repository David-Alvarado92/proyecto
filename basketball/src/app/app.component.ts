import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BasketballScoreboardComponent } from './components/basketball-scoreboard/basketball-scoreboard.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, BasketballScoreboardComponent],
  template: `
    <app-basketball-scoreboard></app-basketball-scoreboard>
  `,
  styles: [`
    :host {
      display: block;
      height: 100%;
    }
  `]
})
export class AppComponent {
  title = 'Marcador de Baloncesto - Basketball Scoreboard';
}