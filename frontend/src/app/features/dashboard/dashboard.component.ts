import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  // TODO: reemplazar estos datos de ejemplo por los del backend (/api/dashboard/...)
  desde = '2026-11-01';
  hasta = '2026-11-30';

  indicadores = [
    { valor: '48', texto: 'Órdenes del mes' },
    { valor: 'S/ 36,420', texto: 'Ingresos del mes' },
    { valor: '12', texto: 'Órdenes en proceso' },
    { valor: '5', texto: 'Repuestos con stock bajo' },
  ];

  ingresosPorMes = [
    { mes: 'Jun', valor: 22 }, { mes: 'Jul', valor: 28 }, { mes: 'Ago', valor: 31 },
    { mes: 'Sep', valor: 36 }, { mes: 'Oct', valor: 29 }, { mes: 'Nov', valor: 41 },
  ];

  porEstado = [
    { estado: 'En reparación', cantidad: 30, color: '#f2a900' },
    { estado: 'Diagnóstico', cantidad: 25, color: '#2d4db5' },
    { estado: 'Listo', cantidad: 30, color: '#27ae60' },
    { estado: 'Entregado', cantidad: 15, color: '#1e2761' },
  ];

  serviciosTop = [
    { nombre: 'Cambio de aceite', cantidad: 38 }, { nombre: 'Frenos', cantidad: 24 },
    { nombre: 'Alineamiento', cantidad: 19 }, { nombre: 'Suspensión', cantidad: 12 },
  ];

  get maximo(): number {
    return Math.max(...this.ingresosPorMes.map((i) => i.valor));
  }

  get maximoServicio(): number {
    return Math.max(...this.serviciosTop.map((s) => s.cantidad));
  }

  get fondoDonut(): string {
    const total = this.porEstado.reduce((a, e) => a + e.cantidad, 0);
    let acumulado = 0;
    const tramos = this.porEstado.map((e) => {
      const ini = (acumulado / total) * 100;
      acumulado += e.cantidad;
      return e.color + ' ' + ini + '% ' + (acumulado / total) * 100 + '%';
    });
    return 'conic-gradient(' + tramos.join(', ') + ')';
  }

  filtrar(): void {
    // TODO: volver a pedir los datos al backend con las fechas elegidas
  }
}
