import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Session {
  connecte = signal(false);
  nom = signal('');
  email = signal('');
  role = signal<'etudiant' | 'organisateur'>('etudiant');

  connecter(email: string, role: 'etudiant' | 'organisateur' = 'etudiant') {
    this.email.set(email);
    this.nom.set(email.split('@')[0]);
    this.role.set(role);
    this.connecte.set(true);
  }

  deconnecter() {
    this.email.set('');
    this.nom.set('');
    this.connecte.set(false);
  }
}