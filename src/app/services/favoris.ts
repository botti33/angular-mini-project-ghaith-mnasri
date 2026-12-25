import { Injectable, signal } from '@angular/core';
import { Favori } from '../modeles/favori';

@Injectable({ providedIn: 'root' })
export class Favoris {
  private _liste = signal<Favori[]>([]);
  readonly liste = this._liste.asReadonly();

  ajouter(evenementId: number, email: string) {
    this._liste.update(l => [...l, { evenementId, email }]);
  }

  retirer(evenementId: number, email: string) {
    this._liste.update(l =>
      l.filter(f => !(f.evenementId === evenementId && f.email === email))
    );
  }

  basculer(evenementId: number, email: string) {
    if (this.estFavori(evenementId, email)) {
      this.retirer(evenementId, email);
    } else {
      this.ajouter(evenementId, email);
    }
  }

  estFavori(evenementId: number, email: string): boolean {
    return this._liste().some(f => f.evenementId === evenementId && f.email === email);
  }

  parEmail(email: string): Favori[] {
    return this._liste().filter(f => f.email === email);
  }
}