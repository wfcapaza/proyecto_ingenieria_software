import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ordenes-lista',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './ordenes-lista.component.html',
})
export class OrdenesListaComponent {
  // TODO semana 5-6: OrdenService con GET /api/ordenes (filtros y paginacion en el servidor)
  buscar = '';
  estado = '';
  estados = ['Recibido', 'Diagnóstico', 'Cotizado', 'Aprobado', 'Reparación', 'Listo', 'Entregado', 'Cancelado'];
  ordenes = [
    { id: 142, cliente: 'Juan Pérez', placa: 'ABC-123', mecanico: 'Carlos R.', estado: 'Reparación', ingreso: '23/11/2026', total: 285 },
    { id: 141, cliente: 'María Soto', placa: 'XYZ-889', mecanico: 'Luis P.', estado: 'Listo', ingreso: '22/11/2026', total: 540 },
    { id: 140, cliente: 'Transportes Andes', placa: 'BKT-554', mecanico: 'Carlos R.', estado: 'Diagnóstico', ingreso: '22/11/2026', total: 0 },
    { id: 139, cliente: 'Pedro Luna', placa: 'CDE-221', mecanico: 'Miguel A.', estado: 'Entregado', ingreso: '21/11/2026', total: 180 },
    { id: 138, cliente: 'Ana Ríos', placa: 'FGH-410', mecanico: 'Luis P.', estado: 'Recibido', ingreso: '21/11/2026', total: 0 },
  ];
  paginas = [1, 2, 3];
  paginaActual = 1;

  get filtradas() {
    const t = this.buscar.toLowerCase();
    return this.ordenes.filter((o) =>
      (o.placa.toLowerCase().includes(t) || o.cliente.toLowerCase().includes(t)) && (!this.estado || o.estado === this.estado));
  }

  claseEstado(estado: string): string {
    return estado.toLowerCase().replace('ó', 'o').replace('í', 'i');
  }
}
