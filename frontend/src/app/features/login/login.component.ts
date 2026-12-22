import { Component, inject } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { HttpErrorResponse } from '@angular/common/http';

import { finalize, switchMap } from 'rxjs';

import { AuthService } from '../../core/auth.service';

@Component({

  selector: 'app-login',

  standalone: true,

  imports: [
    ReactiveFormsModule
  ],

  templateUrl: './login.component.html'

})
export class LoginComponent {

  private readonly fb = inject(FormBuilder);

  private readonly auth = inject(AuthService);

  private readonly router = inject(Router);

  mostrarClave = false;

  cargando = false;

  error = '';

  form = this.fb.nonNullable.group({

    correo: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    password: [
      '',
      [
        Validators.required
      ]
    ]

  });

  invalido(campo: string): boolean {

    const control = this.form.get(campo);

    return !!control
      && control.invalid
      && control.touched;

  }

  ingresar(): void {

    this.error = '';

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;

    }

    if (this.cargando) {
      return;
    }

    this.cargando = true;

    const { correo, password } =
      this.form.getRawValue();

    this.auth.login(correo, password).pipe(

      switchMap(() =>
        this.auth.usuarioActual()
      ),

      finalize(() => {

        this.cargando = false;

      })

    ).subscribe({

      next: () => {

        this.router.navigateByUrl(
          this.auth.rutaInicio()
        );

      },

      error: (err: HttpErrorResponse) => {

        this.auth.logout();

        if (err.status === 401) {

          this.error =
            'Correo o contraseña incorrectos';

        } else if (err.status === 0) {

          this.error =
            'No se pudo conectar con el servidor';

        } else {

          this.error =
            'Ocurrió un error al iniciar sesión';

        }

      }

    });

  }

}
