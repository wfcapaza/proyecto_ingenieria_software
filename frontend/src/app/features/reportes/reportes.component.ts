import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './reportes.component.html',
})
export class ReportesComponent {
  pestanas = ['Ingresos por periodo', 'Productividad por mecánico', 'Deudas pendientes'];
  activa = 0;
  desde = '2026-11-01';
  hasta = '2026-11-30';

  // TODO semana 8: reemplazar por /api/reportes/ingresos, /productividad y /deudas
  ingresos = [
    { fecha: '01/11', ordenes: 3, ingreso: 1250, cobrado: 1250 },
    { fecha: '02/11', ordenes: 5, ingreso: 2180, cobrado: 1980 },
    { fecha: '03/11', ordenes: 2, ingreso: 860, cobrado: 860 },
    { fecha: '04/11', ordenes: 4, ingreso: 1740, cobrado: 1400 },
  ];
  productividad = [
    { mecanico: 'Carlos R.', ordenes: 21, tiempo: '2.1 días' },
    { mecanico: 'Luis P.', ordenes: 17, tiempo: '2.6 días' },
    { mecanico: 'Miguel A.', ordenes: 10, tiempo: '1.9 días' },
  ];
  deudas = [
    { cliente: 'Juan Pérez', orden: 'OS-142', total: 285, pagado: 100 },
    { cliente: 'María Soto', orden: 'OS-141', total: 540, pagado: 400 },
  ];

  get totalIngreso(): number { return this.ingresos.reduce((a, i) => a + i.ingreso, 0); }
  get totalCobrado(): number { return this.ingresos.reduce((a, i) => a + i.cobrado, 0); }

  generar(): void { /* TODO: volver a pedir el reporte al backend */ }
  exportar(formato: string): void { /* TODO: GET /api/reportes/ingresos/exportar?formato=... */ }
}
