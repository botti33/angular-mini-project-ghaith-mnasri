import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Categorie } from '../../modeles/evenement';
import { dateFutureValidator } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css'
})
export class NouvelEvenement {
  private evenementsService = inject(Evenements);
  private router = inject(Router);

  form = new FormGroup({
    titre: new FormControl('', [Validators.required]),
    categorie: new FormControl('', [Validators.required]),
    date: new FormControl('', [Validators.required, dateFutureValidator]),
    lieu: new FormControl('', [Validators.required]),
    capacite: new FormControl('', [Validators.required, Validators.min(1)]),
    description: new FormControl('', [Validators.required, Validators.minLength(20)])
  });

  soumettre() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.evenementsService.ajouter(
      v.titre ?? '',
      v.categorie as Categorie,
      new Date(v.date ?? ''),
      v.lieu ?? '',
      Number(v.capacite),
      v.description ?? ''
    );
    this.router.navigateByUrl('/evenements');
  }
}