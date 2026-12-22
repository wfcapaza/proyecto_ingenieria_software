import { inject } from '@angular/core';

import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import { Router } from '@angular/router';

import { catchError, throwError } from 'rxjs';

import { AuthService } from './auth.service';
import { API_URL } from './api';

export const authInterceptor: HttpInterceptorFn = (
  req,
  next
) => {

  const auth = inject(AuthService);
  const router = inject(Router);

  const token = auth.token;

  const esNuestraApi =
    req.url.startsWith(`${API_URL}/api/`);

  const esLogin =
    req.url === `${API_URL}/api/auth/login`;

  if (!esNuestraApi || esLogin) {

    return next(req);

  }

  const peticion = token

    ? req.clone({

        setHeaders: {
          Authorization: `Bearer ${token}`
        }

      })

    : req;

  return next(peticion).pipe(

    catchError((error: HttpErrorResponse) => {

      if (error.status === 401) {

        auth.logout();

        router.navigate(['/login']);

      }

      return throwError(() => error);

    })

  );

};
