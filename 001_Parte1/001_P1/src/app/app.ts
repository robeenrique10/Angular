import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('001_P1');
  readonly puntosDragones = signal(0);
  readonly puntosRobots = signal(0);

  sumarDragon(): void {
    this.puntosDragones.update((valor) => valor + 1);
  }

  sumarRobots(): void {
    this.puntosRobots.update((valor) => valor + 1);
  }

  reiniciarPartida(): void {
    this.puntosDragones.set(0);
    this.puntosRobots.set(0);
  }
}
