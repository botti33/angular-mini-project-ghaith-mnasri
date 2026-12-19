import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

@Component({
  selector: 'app-carte-evenement',
  imports: [RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css'
})
export class CarteEvenement {
  @Input() evenement!: Evenement;
}