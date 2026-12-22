import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-no-encontrado',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="text-align: center; padding: 80px 20px;">
      <h1>404</h1>
      <p>La página que busca no existe.</p>
      <a class="btn" routerLink="/dashboard">Volver al inicio</a>
    </div>
  `,
})
export class NoEncontradoComponent {}
