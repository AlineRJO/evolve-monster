import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InventoryComponent } from './components/inventory/inventory.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InventoryComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('evolve-monster');
}
