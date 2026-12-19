import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'triEvenements' })
export class TriEvenementsPipe implements PipeTransform {
  transform(evenements: Evenement[], sens: 'asc' | 'desc' = 'asc'): Evenement[] {
    const copie = [...evenements].sort((a, b) => a.titre.localeCompare(b.titre));
    return sens === 'desc' ? copie.reverse() : copie;
  }
}