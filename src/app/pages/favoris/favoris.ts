import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Session } from '../../services/session';
import { Evenements } from '../../services/evenements';
import { Favoris } from '../../services/favoris';
import { Favori } from '../../modeles/favori';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

@Component({
  selector: 'app-favoris',
  imports: [RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './favoris.html',
  styleUrl: './favoris.css'
})
export class MesFavoris {
  session = inject(Session);
  catalogue = inject(Evenements);
  favoris = inject(Favoris);

  get mesFavoris(): Favori[] {
    return this.favoris.parEmail(this.session.email());
  }

  getEvenement(id: number): Evenement {
    return this.catalogue.trouver(id)!;
  }
}