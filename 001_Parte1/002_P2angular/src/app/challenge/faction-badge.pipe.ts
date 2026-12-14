import { Pipe, PipeTransform } from '@angular/core';
import { Faction } from '../models/fighter.model';

@Pipe({
  name: 'factionBadge'
})
/**
 * Pipe que filtra la facción del luchador y le asigna dragon alfa a la fación dragón
 * y robot titán a la facción de los robots.
 */
export class FactionBadgePipe implements PipeTransform {
  transform(value: Faction): string {
    switch (value)  {
      case 'dragon':
        return '🐉 DRAGÓN ALFA';
      case 'robot':
        return '🤖 ROBOT TITÁN';
      default:
        return value;
    }
  }

}
