import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-orden-detalle',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './orden-detalle.component.html',
})
export class OrdenDetalleComponent {
  id: string | null;
  etapas = ['Recibido', 'Diagnóstico', 'Cotizado', 'Aprobado', 'Reparación', 'Listo', 'Entregado'];
  estadoActual = 'Reparación';

  // TODO semana 6: reemplazar estos datos por GET /api/ordenes/{id}
  orden = { cliente: 'Juan Pérez', telefono: '987 654 321', vehiculo: 'Toyota Hilux 2018 · ABC-123', kilometraje: 84500, falla: 'Ruido al frenar', mecanico: 'Carlos R.' };
  costos = { manoObra: 200, repuestos: 85, pagado: 100 };
  historial = [
    { fecha: '23/11 14:30', estado: 'Recibido', usuario: 'Rosa C.' },
    { fecha: '23/11 15:10', estado: 'Diagnóstico', usuario: 'Carlos R.' },
    { fecha: '23/11 16:00', estado: 'Cotizado', usuario: 'Carlos R.' },
    { fecha: '23/11 17:20', estado: 'Aprobado', usuario: 'Rosa C.' },
    { fecha: '24/11 09:05', estado: 'Reparación', usuario: 'Carlos R.' },
  ];
  trabajos = ['Cambio de pastillas delanteras', 'Rectificado de discos', 'Purga del sistema de frenos'];
  diagnostico = 'Pastillas desgastadas; discos con rayas leves.';
  nuevoEstado = 'Listo';
  montoPago = 0;
  mostrarPago = false;

  constructor(route: ActivatedRoute) {
    this.id = route.snapshot.paramMap.get('id');
  }

  get total(): number { return this.costos.manoObra + this.costos.repuestos; }
  get saldo(): number { return this.total - this.costos.pagado; }
  indiceActual(): number { return this.etapas.indexOf(this.estadoActual); }

  cambiarEstado(): void { /* TODO: PATCH /api/ordenes/{id}/estado */ }
  registrarPago(): void { /* TODO: POST /api/ordenes/{id}/pagos */ this.mostrarPago = false; }
  guardarDiagnostico(): void { /* TODO: PATCH /api/ordenes/{id}/diagnostico */ }
}
