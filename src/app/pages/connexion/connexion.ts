import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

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
  role: 'etudiant' | 'organisateur' = 'etudiant';

  seConnecter() {
    this.session.connecter(this.email, this.role);
    this.router.navigateByUrl(this.retour || '/evenements');
  }
}