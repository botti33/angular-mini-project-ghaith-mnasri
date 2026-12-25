import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
import { Session } from '../../services/session';
import { Favoris } from '../../services/favoris';

@Component({
  selector: 'app-carte-evenement',
  imports: [RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css'
})
export class CarteEvenement {
  @Input() evenement!: Evenement;
  session = inject(Session);
  favoris = inject(Favoris);
}