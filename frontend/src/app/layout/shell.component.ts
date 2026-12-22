import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';

interface OpcionMenu { texto: string; ruta: string; roles: string[]; }

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.component.html',
})
export class ShellComponent {
  private readonly todas: OpcionMenu[] = [
    { texto: 'Dashboard', ruta: '/dashboard', roles: ['ADMINISTRADOR', 'RECEPCIONISTA'] },
    { texto: 'Clientes y vehículos', ruta: '/clientes', roles: ['ADMINISTRADOR', 'RECEPCIONISTA'] },
    { texto: 'Órdenes', ruta: '/ordenes', roles: ['ADMINISTRADOR', 'RECEPCIONISTA', 'MECANICO'] },
    { texto: 'Repuestos', ruta: '/repuestos', roles: ['ADMINISTRADOR', 'RECEPCIONISTA', 'MECANICO'] },
    { texto: 'Reportes', ruta: '/reportes', roles: ['ADMINISTRADOR'] },
  ];
  menu: OpcionMenu[];

  constructor(public auth: AuthService, private router: Router) {
    // El menu cambia segun el rol del usuario
    this.menu = this.todas.filter((o) => o.roles.includes(auth.rol));
  }

  get inicial(): string {
    return this.auth.nombre.charAt(0).toUpperCase();
  }

  salir(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
