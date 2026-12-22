import { Component } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-repuestos',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './repuestos.component.html',
})
export class RepuestosComponent {
  // TODO: reemplazar por RepuestoService (GET /api/repuestos)
  buscar = '';
  categoria = '';
  soloBajos = false;
  repuestos = [
    { codigo: 'REP-001', nombre: 'Pastillas de freno', categoria: 'Frenos', stock: 3, minimo: 5, precio: 85 },
    { codigo: 'REP-002', nombre: 'Filtro de aceite', categoria: 'Motor', stock: 24, minimo: 10, precio: 18 },
    { codigo: 'REP-003', nombre: 'Aceite 10W-40 (L)', categoria: 'Lubricantes', stock: 40, minimo: 20, precio: 32 },
    { codigo: 'REP-004', nombre: 'Bujía', categoria: 'Motor', stock: 2, minimo: 8, precio: 12 },
    { codigo: 'REP-005', nombre: 'Amortiguador', categoria: 'Suspensión', stock: 9, minimo: 4, precio: 210 },
  ];

  // TODO: validadores (codigo y nombre obligatorios, stock >= 0, precio > 0)
  form = this.fb.group({ codigo: [''], nombre: [''], categoria: [''], precioVenta: [''], stock: [''], stockMinimo: [''] });

  constructor(private fb: FormBuilder) {}

  get categorias(): string[] { return [...new Set(this.repuestos.map((r) => r.categoria))]; }

  get filtrados() {
    const t = this.buscar.toLowerCase();
    return this.repuestos.filter((r) =>
      (r.nombre.toLowerCase().includes(t) || r.codigo.toLowerCase().includes(t)) &&
      (!this.categoria || r.categoria === this.categoria) &&
      (!this.soloBajos || this.esBajo(r)));
  }

  esBajo(r: { stock: number; minimo: number }): boolean { return r.stock < r.minimo; }

  invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && c.touched;
  }

  guardar(): void {
    // TODO: POST /api/repuestos
  }
}
