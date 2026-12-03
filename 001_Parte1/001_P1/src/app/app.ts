import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Componente raíz de la aplicación, este componente gestiona el marcador de la partida
 */
@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  /** Nombre de la aplicación */
  protected readonly title = signal('001_P1');
  /** Puntuación del equipo de los dragones por defecto */
  readonly puntosDragones = signal(0);
  /** Puntación del equipo de los robots por defecto */
  readonly puntosRobots = signal(0);

  /** Incrementa en un punto el marcador del equipo de los dragones */
  sumarDragon(): void {
    // El update lo utilizamos para sumarle 1 punto al valor que ya tiene el marcador del dragón
    this.puntosDragones.update((valor) => valor + 1);
  }

  /** Incrementa en un punto el marcador del equipo de los robots */
  sumarRobots(): void {
    // El update lo utilizamos para sumarle 1 punto al valor que ya tiene el marcador de los robots
    this.puntosRobots.update((valor) => valor + 1);
  }

  /**
   * Restablece el marcador del encuentro a 0 para los dos equipos
   */
  reiniciarPartida(): void {
    // Se usa el set para establecer ese valor en concreto
    this.puntosDragones.set(0);
    this.puntosRobots.set(0);
  }
}
