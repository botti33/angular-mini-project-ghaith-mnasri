import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Session } from '../../services/session';
import { Favoris } from '../../services/favoris';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

@Component({
  selector: 'app-detail',
  imports: [RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail {
  private evenementsService = inject(Evenements);
  session = inject(Session);
  favoris = inject(Favoris);

  @Input() id = '';

  get evenement(): Evenement | undefined {
    return this.evenementsService.trouver(Number(this.id));
  }
}