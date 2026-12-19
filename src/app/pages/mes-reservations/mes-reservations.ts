import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Session } from '../../services/session';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Reservation } from '../../modeles/reservation';

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css'
})
export class MesReservations {
  session = inject(Session);
  catalogue = inject(Evenements);
  reservations = inject(Reservations);

  get mesReservations(): Reservation[] {
    return this.reservations.liste().filter(r => r.email === this.session.email());
  }
}