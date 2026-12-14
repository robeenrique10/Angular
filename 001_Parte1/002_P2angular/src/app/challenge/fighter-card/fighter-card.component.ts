import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Fighter} from '../../models/fighter.model';
import {FactionBadgePipe} from '../faction-badge.pipe';
import {PercentPipe} from '@angular/common';

@Component({
  selector: 'app-fighter-card',
  imports: [FactionBadgePipe, PercentPipe],
  templateUrl: './fighter-card.component.html',
  styleUrl: './fighter-card.component.css',
  host: {
    '[attr.data-faction]': 'fighter.faction',
    '[class.is-defeated]': 'fighter.health === 0',
  },
})
export class FighterCardComponent {

  /** Entrada de datos obligatoria */
  @Input({ required: true }) fighter!: Fighter;

  /** Emisión de eventos al interactuar */
  @Output() attack = new EventEmitter<number>();
  @Output() heal = new EventEmitter<number>();
  @Output() dismiss = new EventEmitter<number>();
}
