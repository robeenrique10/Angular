import {Component, computed, signal} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Fighter } from '../models/fighter.model';
import {FighterCardComponent} from './fighter-card/fighter-card.component';

/**
 * Pantalla del Entregable 02: Arena de Escuadrones (Dragones vs Robots).
 *
 * Punto de partida para el reto práctico evaluable.
 * Aquí el estudiante construirá la arena aplicando:
 * - Writable Signals para la lista de combatientes.
 * - Computed Signals para la fuerza de cada bando.
 * - Control Flow (@for + @empty) para el renderizado del cuadrilátero.
 * - Componente hijo para cada combatiente (@Input / @Output).
 * - Pipe personalizado para el bando o rango.
 */
@Component({
  selector: 'app-challenge',
  standalone: true,
  imports: [CommonModule, RouterLink, FighterCardComponent],
  templateUrl: './challenge.component.html',
  styleUrl: './challenge.component.css',
})
export class ChallengeComponent {
  // Datos semilla de ejemplo listos para ser consumidos en un Signal
  readonly initialFighters: Fighter[] = [
    {
      id: 1,
      name: 'Ignis el Temible',
      faction: 'dragon',
      health: 120,
      maxHealth: 120,
      attackPower: 35,
      status: 'listo',
      victories: 4,
      registeredAt: new Date(),
    },
    {
      id: 2,
      name: 'Mecha-Titan v4',
      faction: 'robot',
      health: 150,
      maxHealth: 150,
      attackPower: 30,
      status: 'listo',
      victories: 6,
      registeredAt: new Date(),
    },
    {
      id: 3,
      name: 'Draco del Abismo',
      faction: 'dragon',
      health: 90,
      maxHealth: 90,
      attackPower: 45,
      status: 'listo',
      victories: 2,
      registeredAt: new Date(),
    },
    {
      id: 4,
      name: 'Cyber-Drone Z',
      faction: 'robot',
      health: 80,
      maxHealth: 80,
      attackPower: 25,
      status: 'listo',
      victories: 1,
      registeredAt: new Date(),
    },
  ];

  /**
   * Array signal el cual colecciona todos los luchadores para poder mostrarlos posteriormente en la arena de combate
   */
  readonly fighters = signal<Fighter[]>(this.initialFighters);

  /**
   * Computed que calcula la vida de los dragones en todo momento y cambiará cuando ataques, cures o cualquier cosa
   */
  readonly dragonHealth = computed(() =>
    this.fighters()
      .filter(f => f.faction === 'dragon')
      .reduce((sum, f) => sum + Math.max(0, f.health), 0)
  );

  /**
   * Computed que calcula la vida de los robots en todo momento y cambiará cuando ataques, cures o cualquier cosa
   */
  readonly robotHealth = computed(() =>
    this.fighters()
      .filter(f => f.faction === 'robot')
      .reduce((sum, f) => sum + Math.max(0, f.health), 0)
  );

  /**
   * Computed de texto que manda un mensaje de quien va ganando la partida
   */
  readonly marcador = computed<string>(() =>{
      const dragon = this.dragonHealth();
      const robot = this.robotHealth();
      if (dragon > robot) {
        return '🏆 Los Dragones 🐉 dominan la batalla';
      } else if (dragon < robot) {
        return '🏆 Los Robots 🤖 dominan la batalla';
      } else {
        return '¡Empate épico!';
      }
  });

  /**
   * Método que ve si todos los luchadores están eliminados
   */
  readonly allDefeated = computed(() =>
    this.fighters().length > 0 &&
    this.fighters().every(f => f.status === 'derrotado')
  );

  /**
   * El combatiente con este id ataca
   */
  onToggleAttack(id: number): void {
    this.fighters.update(current =>
      current.map((f): Fighter => {
        if (f.id !== id) return f;                    // los demás no cambian
        const health = Math.max(0, f.health - 15);    // nunca por debajo de 0
        return {
          ...f,
          health,
          status: health === 0 ? 'derrotado' : 'herido',
        };
      })
    );
  }

  /**
   * El combatiente con este id se curará
   */
  onToggleHealth(id: number): void {
    this.fighters.update(current =>
      current.map((f): Fighter => {
        if (f.id !== id) return f;
        const health = Math.min(f.maxHealth, f.health + 10); // nunca por encima del máximo
        return {
          ...f,
          health,
          status: health === f.maxHealth ? 'listo' : 'herido',
        };
      })
    );
  }

  /**
   * El combatiente con este id se retirará de la arena de combate
   */
  onToggleRetired(id: number): void {
    this.fighters.update(current => current.filter(f => f.id !== id));
  }

  /**
   * Método que restaura todos los valores de los combatientes a los iniciales
   */
  restoreDefault(): void {
    this.fighters.set(this.initialFighters);
  }

}
