import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-introuvable',
  imports: [RouterLink],
  template: `
    <h1>Page introuvable</h1>
    <p>Cette adresse ne correspond à aucun écran de l'application.</p>
    <a routerLink="/">Retour à l'accueil</a>
  `
})
export class Introuvable {}