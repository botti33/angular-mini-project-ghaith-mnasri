import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard-guard';
import { organisateurGuard } from './guards/organisateur-guard-guard';
import { Accueil } from './pages/accueil/accueil';
import { Liste } from './pages/liste/liste';
import { Detail } from './pages/detail/detail';
import { Connexion } from './pages/connexion/connexion';
import { Introuvable } from './pages/introuvable/introuvable';

export const routes: Routes = [
  { path: '', component: Accueil, title: 'Accueil' },
  { path: 'evenements', component: Liste, title: 'Catalogue' },
  { path: 'evenements/:id', component: Detail, title: 'Détail' },
  { path: 'connexion', component: Connexion, title: 'Connexion' },
  {
    path: 'mes-reservations',
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then(m => m.MesReservations),
    canActivate: [authGuard],
    title: 'Mes réservations'
  },
  {
    path: 'favoris',
    loadComponent: () =>
      import('./pages/favoris/favoris').then(m => m.MesFavoris),
    canActivate: [authGuard],
    title: 'Mes favoris'
  },
  {
    path: 'evenements/:id/reservation',
    loadComponent: () =>
      import('./pages/reservation/reservation').then(m => m.Reservation),
    canActivate: [authGuard],
    title: 'Réservation'
  },
  {
    path: 'nouvel-evenement',
    loadComponent: () =>
      import('./pages/nouvel-evenement/nouvel-evenement').then(m => m.NouvelEvenement),
    canActivate: [authGuard, organisateurGuard],
    title: 'Nouvel événement'
  },
  { path: '**', component: Introuvable, title: 'Page introuvable' }
];