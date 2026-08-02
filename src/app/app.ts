import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MonsterComponent } from "./components/monster/monster.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MonsterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('evolve-monster');
}
