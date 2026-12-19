import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenementsPipe implements PipeTransform {
  transform(evenements: Evenement[], recherche: string): Evenement[] {
    if (!recherche) return evenements;
    const q = recherche.toLowerCase();
    return evenements.filter(e => e.titre.toLowerCase().includes(q));
  }
}