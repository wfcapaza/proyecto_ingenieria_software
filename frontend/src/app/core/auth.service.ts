import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { API_URL } from './api';

import {
  LoginRequest,
  LoginResponse,
  UsuarioActual
} from './auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http = inject(HttpClient);
  private sesion: LoginResponse | null = null;

  get token(): string | null {
    return this.sesion?.token ?? null;
  }

  get nombre(): string {
    return this.sesion?.nombre ?? '';
  }

  get rol(): string {
    return this.sesion?.rol ?? '';
  }

  login(
    correo: string,
    password: string
  ): Observable<LoginResponse> {

    const request: LoginRequest = {
      correo,
      password
    };

    return this.http.post<LoginResponse>(
      `${API_URL}/api/auth/login`,
      request
    ).pipe(
      tap(respuesta => {
        this.sesion = respuesta;
      })

    );

  }

  usuarioActual(): Observable<UsuarioActual> {

    return this.http.get<UsuarioActual>(
      `${API_URL}/api/auth/me`
    );

  }

  estaAutenticado(): boolean {

    if (!this.token) {
      return false;
    }

    try {

      const payload = this.token.split('.')[1];

      const base64 = payload
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const datos = JSON.parse(atob(base64));

      return typeof datos.exp === 'number'
        && datos.exp * 1000 > Date.now();

    } catch {
      return false;
    }

  }

  rutaInicio(): string {

    return this.rol === 'MECANICO'
      ? '/ordenes'
      : '/dashboard';

  }

  logout(): void {
    this.sesion = null;
  }

}
