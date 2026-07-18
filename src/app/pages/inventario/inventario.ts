import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Medicamento {
  id: number;
  nombre: string;
  presentacion: string;
  laboratorio: string;
  stock: number;
  stockMinimo: number;
  vencimiento: string;
}

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css'
})
export class Inventario {
  busqueda = '';
  filtroStock = 'Todos';
  mostrarFormulario = false;

  medicamentos: Medicamento[] = [
    {
      id: 1,
      nombre: 'Paracetamol',
      presentacion: '500 mg - Tabletas',
      laboratorio: 'Genfar',
      stock: 120,
      stockMinimo: 30,
      vencimiento: '2027-05-10'
    },
    {
      id: 2,
      nombre: 'Ibuprofeno',
      presentacion: '400 mg - Tabletas',
      laboratorio: 'MK',
      stock: 18,
      stockMinimo: 25,
      vencimiento: '2027-02-15'
    },
    {
      id: 3,
      nombre: 'Amoxicilina',
      presentacion: '500 mg - Cápsulas',
      laboratorio: 'La Santé',
      stock: 45,
      stockMinimo: 20,
      vencimiento: '2026-09-20'
    },
    {
      id: 4,
      nombre: 'Diclofenaco',
      presentacion: '50 mg - Tabletas',
      laboratorio: 'Genfar',
      stock: 8,
      stockMinimo: 15,
      vencimiento: '2026-08-01'
    },
    {
      id: 5,
      nombre: 'Loratadina',
      presentacion: '10 mg - Tabletas',
      laboratorio: 'MK',
      stock: 70,
      stockMinimo: 20,
      vencimiento: '2027-07-14'
    }
  ];

  nuevoMedicamento = {
    nombre: '',
    presentacion: '',
    laboratorio: '',
    stock: 0,
    stockMinimo: 0,
    vencimiento: ''
  };

  get totalUnidades(): number {
    return this.medicamentos.reduce(
      (total, medicamento) => total + medicamento.stock,
      0
    );
  }

  get productosBajoStock(): number {
    return this.medicamentos.filter(
      (medicamento) => medicamento.stock <= medicamento.stockMinimo
    ).length;
  }

  get medicamentosFiltrados(): Medicamento[] {
    const termino = this.busqueda.toLowerCase().trim();

    return this.medicamentos.filter((medicamento) => {
      const coincideBusqueda =
        !termino ||
        `${medicamento.nombre} ${medicamento.laboratorio}`
          .toLowerCase()
          .includes(termino);

      const bajoStock =
        medicamento.stock <= medicamento.stockMinimo;

      const coincideFiltro =
        this.filtroStock === 'Todos' ||
        (this.filtroStock === 'Bajo' && bajoStock) ||
        (this.filtroStock === 'Disponible' && !bajoStock);

      return coincideBusqueda && coincideFiltro;
    });
  }

  guardarMedicamento(): void {
    if (!this.nuevoMedicamento.nombre || !this.nuevoMedicamento.presentacion) {
      return;
    }

    this.medicamentos.push({
      id: this.medicamentos.length + 1,
      ...this.nuevoMedicamento
    });

    this.nuevoMedicamento = {
      nombre: '',
      presentacion: '',
      laboratorio: '',
      stock: 0,
      stockMinimo: 0,
      vencimiento: ''
    };

    this.mostrarFormulario = false;
  }

  aumentarStock(medicamento: Medicamento): void {
    medicamento.stock += 10;
  }
}