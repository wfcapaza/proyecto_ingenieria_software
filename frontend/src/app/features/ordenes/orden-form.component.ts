import { Component } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-orden-form',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './orden-form.component.html',
})
export class OrdenFormComponent {
  // TODO: cargar clientes, vehiculos, mecanicos, servicios y repuestos desde el backend
  clientes = ['Juan Pérez', 'María Soto', 'Transportes Andes', 'Pedro Luna'];
  vehiculos = ['ABC-123 · Toyota Hilux', 'XYZ-889 · Kia Rio'];
  mecanicos = ['Carlos R.', 'Luis P.', 'Miguel A.'];
  catalogoServicios = [
    { nombre: 'Cambio de pastillas', precio: 120 }, { nombre: 'Cambio de aceite', precio: 60 }, { nombre: 'Rectificado de discos', precio: 40 },
  ];
  catalogoRepuestos = [
    { nombre: 'Pastillas de freno', precio: 85 }, { nombre: 'Filtro de aceite', precio: 18 }, { nombre: 'Aceite 10W-40 (L)', precio: 32 },
  ];

  servicios = [{ nombre: 'Cambio de pastillas', cantidad: 1, precio: 120 }];
  repuestos = [{ nombre: 'Pastillas de freno', cantidad: 1, precio: 85 }];

  // TODO semana 5: validadores (cliente y vehiculo obligatorios, falla entre 10 y 500 caracteres, km >= 0)
  form = this.fb.group({
    cliente: [''], vehiculo: [''], kilometraje: [''], fallaReportada: [''],
    mecanico: [''], prioridad: ['Normal'], fechaEntregaEst: [''],
  });

  constructor(private fb: FormBuilder, private router: Router) {}

  get totalServicios(): number { return this.servicios.reduce((a, s) => a + s.cantidad * s.precio, 0); }
  get totalRepuestos(): number { return this.repuestos.reduce((a, r) => a + r.cantidad * r.precio, 0); }
  get total(): number { return this.totalServicios + this.totalRepuestos; }

  invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && c.touched;
  }

  agregarServicio(): void { this.servicios.push({ nombre: this.catalogoServicios[0].nombre, cantidad: 1, precio: this.catalogoServicios[0].precio }); }
  quitarServicio(i: number): void { this.servicios.splice(i, 1); }
  agregarRepuesto(): void { this.repuestos.push({ nombre: this.catalogoRepuestos[0].nombre, cantidad: 1, precio: this.catalogoRepuestos[0].precio }); }
  quitarRepuesto(i: number): void { this.repuestos.splice(i, 1); }

  guardar(): void {
    // TODO: POST /api/ordenes con servicios y repuestos; luego ir al detalle de la orden creada
    this.router.navigate(['/ordenes']);
  }
  cancelar(): void { this.router.navigate(['/ordenes']); }
}
