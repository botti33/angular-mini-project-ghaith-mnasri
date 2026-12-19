import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const organisateurGuard: CanActivateFn = (route, state) => {
  const session = inject(Session);
  const router = inject(Router);

  if (session.role() === 'organisateur') {
    return true;
  }

  if (session.connecte()) {
    return router.createUrlTree(['/evenements']);
  }

  return router.createUrlTree(['/connexion'], {
    queryParams: { retour: state.url }
  });
};