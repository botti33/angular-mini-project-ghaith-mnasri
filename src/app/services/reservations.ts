import { Injectable, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private _liste = signal<Reservation[]>([]);
  readonly liste = this._liste.asReadonly();

  ajouter(evenementId: number, nomParticipant: string, email: string,
          telephone: string, nbPlaces: number) {
    this._liste.update(l => {
      const id = l.length > 0 ? Math.max(...l.map(r => r.id)) + 1 : 1;
      return [...l, {
        id, evenementId, nomParticipant, email, telephone, nbPlaces,
        dateReservation: new Date()
      }];
    });
  }

  annuler(evenementId: number, email: string) {
    this._liste.update(l =>
      l.filter(r => !(r.evenementId === evenementId && r.email === email))
    );
  }

  estReserve(evenementId: number, email: string): boolean {
    return this._liste().some(r => r.evenementId === evenementId && r.email === email);
  }

  parEmail(email: string): Reservation[] {
    return this._liste().filter(r => r.email === email);
  }
}