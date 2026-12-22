import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import { AuthService } from './auth.service';

export const rolGuard: CanActivateFn = (route) => {

  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.estaAutenticado()) {

    auth.logout();

    return router.createUrlTree(['/login']);

  }

  const rolesPermitidos: string[] =
    route.data['roles'] ?? [];

  if (
    rolesPermitidos.length === 0 ||
    rolesPermitidos.includes(auth.rol)
  ) {

    return true;

  }

  return router.createUrlTree([
    auth.rutaInicio()
  ]);

};
