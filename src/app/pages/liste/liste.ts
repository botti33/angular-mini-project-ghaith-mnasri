import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenements } from '../../services/evenements';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
import { TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css'
})
export class Liste {
  private evenementsService = inject(Evenements);
  evenements = this.evenementsService.evenements;
  recherche = '';
  tri: 'asc' | 'desc' = 'asc';
}