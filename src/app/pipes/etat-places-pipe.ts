import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'etatPlaces' })
export class EtatPlacesPipe implements PipeTransform {
  transform(e: Evenement, seuil: number = 5): string {
    const restantes = e.capacite - e.placesReservees;
    if (restantes <= 0) return 'Complet';
    if (restantes === 1) return 'Dernière place !';
    if (restantes <= seuil) return `Plus que ${restantes} places`;
    return `${restantes} places disponibles`;
  }
}