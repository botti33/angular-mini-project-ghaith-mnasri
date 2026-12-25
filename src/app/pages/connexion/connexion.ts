import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';
import { COMPTES_DEMO } from '../../donnees/utilisateurs';

@Component({
  selector: 'app-connexion',
  imports: [FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {
  private session = inject(Session);
  private router = inject(Router);

  @Input() retour = '';
  email = '';
  motDePasse = '';
  erreur = '';

  seConnecter() {
    const utilisateur = COMPTES_DEMO.find(
      u => u.email === this.email && u.motDePasse === this.motDePasse
    );

    if (!utilisateur) {
      this.erreur = 'Email ou mot de passe incorrect.';
      return;
    }

    this.erreur = '';
    this.session.connecter(utilisateur.email, utilisateur.role);
    this.router.navigateByUrl(this.retour || '/evenements');
  }
}