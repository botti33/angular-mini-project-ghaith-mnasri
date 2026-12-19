import { Injectable, signal } from '@angular/core';
import { Evenement, Categorie } from '../modeles/evenement';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private _evenements = signal<Evenement[]>(EVENEMENTS_INITIAUX);
  readonly evenements = this._evenements.asReadonly();

  lister(): Evenement[] {
    return this._evenements();
  }

  trouver(id: number): Evenement | undefined {
    return this._evenements().find(e => e.id === id);
  }

  reserver(id: number, nbPlaces: number) {
    this._evenements.update(liste =>
      liste.map(e =>
        e.id === id ? { ...e, placesReservees: e.placesReservees + nbPlaces } : e
      )
    );
  }

  ajouter(titre: string, categorie: Categorie, date: Date, lieu: string,
          capacite: number, description: string) {
    this._evenements.update(liste => {
      const id = liste.length > 0 ? Math.max(...liste.map(e => e.id)) + 1 : 1;
      return [...liste, { id, titre, categorie, date, lieu, capacite, placesReservees: 0, description, club: '', gratuit: false }];
    });
  }
}