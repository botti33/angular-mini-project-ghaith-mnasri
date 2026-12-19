import { Component, Input, OnInit, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { Evenement } from '../../modeles/evenement';
import { nomCompletValidator } from '../../validateurs/nom-complet';
import { placesDisponiblesValidator } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class Reservation implements OnInit {
  private evenementsService = inject(Evenements);
  private session = inject(Session);
  reservations = inject(Reservations);

  @Input() id = '';
  form!: FormGroup;
  confirmation = '';

  get evenement(): Evenement | undefined {
    return this.evenementsService.trouver(Number(this.id));
  }

  get placesRestantes(): number {
    const e = this.evenement;
    return e ? e.capacite - e.placesReservees : 0;
  }

  ngOnInit() {
    this.form = new FormGroup({
      nomParticipant: new FormControl('', [Validators.required, nomCompletValidator]),
      email: new FormControl(this.session.email(), [Validators.required, Validators.email]),
      telephone: new FormControl('', [Validators.pattern(/^[0-9]{8}$/)]),
      nbPlaces: new FormControl(1, [Validators.required, Validators.min(1), placesDisponiblesValidator(this.placesRestantes)]),
      motivation: new FormControl('', [Validators.required, Validators.minLength(20)]),
      conditions: new FormControl(false, [Validators.requiredTrue])
    });
  }

  soumettre() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const nb = Number(v.nbPlaces);
    const ev = this.evenement;
    this.evenementsService.reserver(Number(this.id), nb);
    this.reservations.ajouter(
      Number(this.id),
      v.nomParticipant ?? '',
      this.session.email(),         // ✅ email de session, PAS v.email
      v.telephone ?? '',
      nb
    );
    this.confirmation = ev
      ? `Merci ${v.nomParticipant} ! Votre réservation à « ${ev.titre} » est enregistrée.`
      : 'Réservation enregistrée.';
    this.form.reset();
  }
}