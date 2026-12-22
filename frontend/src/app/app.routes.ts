import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { rolGuard } from './core/rol.guard';
import { LoginComponent } from './features/login/login.component';
import { ShellComponent } from './layout/shell.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ClientesComponent } from './features/clientes/clientes.component';
import { RepuestosComponent } from './features/repuestos/repuestos.component';
import { OrdenesListaComponent } from './features/ordenes/ordenes-lista.component';
import { OrdenFormComponent } from './features/ordenes/orden-form.component';
import { OrdenDetalleComponent } from './features/ordenes/orden-detalle.component';
import { ReportesComponent } from './features/reportes/reportes.component';
import { NoEncontradoComponent } from './features/no-encontrado/no-encontrado.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardComponent, canActivate: [rolGuard], data: { roles: ['ADMINISTRADOR', 'RECEPCIONISTA'] } },
      { path: 'clientes', component: ClientesComponent, canActivate: [rolGuard], data: { roles: ['ADMINISTRADOR', 'RECEPCIONISTA'] } },
      { path: 'repuestos', component: RepuestosComponent, canActivate: [rolGuard], data: { roles: ['ADMINISTRADOR', 'RECEPCIONISTA', 'MECANICO'] } },
      { path: 'ordenes', component: OrdenesListaComponent },
      { path: 'ordenes/nueva', component: OrdenFormComponent, canActivate: [rolGuard], data: { roles: ['ADMINISTRADOR', 'RECEPCIONISTA'] } },
      { path: 'ordenes/:id', component: OrdenDetalleComponent },
      { path: 'reportes', component: ReportesComponent, canActivate: [rolGuard], data: { roles: ['ADMINISTRADOR'] } },
    ],
  },
  { path: '**', component: NoEncontradoComponent },
];
