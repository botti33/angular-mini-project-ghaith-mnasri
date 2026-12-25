import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { EnTete } from './composants/en-tete/en-tete';
import { PiedPage } from './composants/pied-page/pied-page';
import { Session } from './services/session';
import { Reservations } from './services/reservations';
import { Favoris } from './services/favoris';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, EnTete, PiedPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  session = inject(Session);
  reservations = inject(Reservations);
  favoris = inject(Favoris);
  private router = inject(Router);

  get nbReservations(): number {
    return this.reservations.liste()
      .filter(r => r.email === this.session.email()).length;
  }

  get nbFavoris(): number {
    return this.favoris.parEmail(this.session.email()).length;
  }

  deconnecter() {
    this.session.deconnecter();
    this.router.navigateByUrl('/');
  }
}