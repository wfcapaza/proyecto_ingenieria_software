import { Component } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './clientes.component.html',
})
export class ClientesComponent {
  // TODO semana 5: crear ClienteService con HttpClient y reemplazar estos datos de ejemplo
  buscar = '';
  mostrarForm = false;
  clientes = [
    { id: 1, documento: '74125896', nombres: 'Juan Pérez', telefono: '987654321', correo: 'juan.perez@correo.com', direccion: 'Av. Ejército 123' },
    { id: 2, documento: '45871236', nombres: 'María Soto', telefono: '954123789', correo: 'maria.soto@correo.com', direccion: 'Calle Mercaderes 45' },
    { id: 3, documento: '20458796', nombres: 'Transportes Andes', telefono: '958741236', correo: 'andes@correo.com', direccion: 'Parque Industrial' },
    { id: 4, documento: '70123456', nombres: 'Pedro Luna', telefono: '941258963', correo: 'pedro.luna@correo.com', direccion: 'Av. Dolores 800' },
  ];
  vehiculos = [
    { clienteId: 1, placa: 'ABC-123', marca: 'Toyota', modelo: 'Hilux', anio: 2018 },
    { clienteId: 1, placa: 'XYZ-889', marca: 'Kia', modelo: 'Rio', anio: 2020 },
    { clienteId: 2, placa: 'CDE-221', marca: 'Hyundai', modelo: 'Tucson', anio: 2019 },
    { clienteId: 3, placa: 'BKT-554', marca: 'Volvo', modelo: 'FH', anio: 2017 },
  ];
  historial = [
    { clienteId: 1, id: 142, placa: 'ABC-123', fecha: '23/11/2026', estado: 'Entregado' },
    { clienteId: 1, id: 118, placa: 'XYZ-889', fecha: '02/11/2026', estado: 'Entregado' },
    { clienteId: 2, id: 140, placa: 'CDE-221', fecha: '22/11/2026', estado: 'Reparación' },
  ];
  elegido = this.clientes[0];

  // TODO semana 5: validadores (documento de 8 digitos, nombres obligatorios, correo con formato)
  form = this.fb.group({
    tipoDocumento: ['DNI'],
    numeroDocumento: [''],
    nombres: [''],
    telefono: [''],
    correo: [''],
    direccion: [''],
  });

  constructor(private fb: FormBuilder) {}

  get filtrados() {
    const t = this.buscar.toLowerCase();
    return this.clientes.filter((c) => c.nombres.toLowerCase().includes(t) || c.documento.includes(t));
  }
  get vehiculosDelCliente() { return this.vehiculos.filter((v) => v.clienteId === this.elegido.id); }
  get historialDelCliente() { return this.historial.filter((h) => h.clienteId === this.elegido.id); }

  invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && c.touched;
  }
  claseEstado(estado: string): string { return estado.toLowerCase().replace('ó', 'o').replace('í', 'i'); }

  elegir(c: any): void { this.elegido = c; }

  guardar(): void {
    // TODO: POST /api/clientes y refrescar la lista
    this.mostrarForm = false;
  }
}
