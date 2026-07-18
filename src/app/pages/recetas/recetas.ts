import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Receta {
  id: number;
  fecha: string;
  paciente: string;
  medico: string;
  diagnostico: string;
  medicamentos: string[];
  estado: 'Emitida' | 'Entregada';
}

@Component({
  selector: 'app-recetas',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './recetas.html',
  styleUrl: './recetas.css'
})
export class Recetas {
  busqueda = '';
  mostrarFormulario = false;
  mensaje = '';

  recetas: Receta[] = [
    {
      id: 1,
      fecha: '17/07/2026',
      paciente: 'Juan Pérez',
      medico: 'Dr. Gabriel Torres',
      diagnostico: 'Cefalea tensional',
      medicamentos: ['Paracetamol 500 mg', 'Complejo B'],
      estado: 'Emitida'
    },
    {
      id: 2,
      fecha: '15/07/2026',
      paciente: 'María López',
      medico: 'Dr. Gabriel Torres',
      diagnostico: 'Infección respiratoria',
      medicamentos: ['Amoxicilina 500 mg', 'Ibuprofeno 400 mg'],
      estado: 'Entregada'
    },
    {
      id: 3,
      fecha: '12/07/2026',
      paciente: 'Carlos Mora',
      medico: 'Dra. Andrea López',
      diagnostico: 'Dolor muscular',
      medicamentos: ['Diclofenaco 50 mg'],
      estado: 'Emitida'
    }
  ];

  nuevaReceta = {
    paciente: '',
    diagnostico: '',
    medicamento: '',
    dosis: '',
    frecuencia: '',
    duracion: '',
    indicaciones: ''
  };

  get recetasFiltradas(): Receta[] {
    const termino = this.busqueda.toLowerCase().trim();

    if (!termino) {
      return this.recetas;
    }

    return this.recetas.filter((receta) =>
      `${receta.paciente} ${receta.diagnostico}`
        .toLowerCase()
        .includes(termino)
    );
  }

  guardarReceta(): void {
    if (
      !this.nuevaReceta.paciente ||
      !this.nuevaReceta.diagnostico ||
      !this.nuevaReceta.medicamento
    ) {
      this.mensaje = 'Complete los campos obligatorios.';
      return;
    }

    this.recetas.unshift({
      id: this.recetas.length + 1,
      fecha: new Date().toLocaleDateString('es-EC'),
      paciente: this.nuevaReceta.paciente,
      medico: 'Dr. Gabriel Torres',
      diagnostico: this.nuevaReceta.diagnostico,
      medicamentos: [
        `${this.nuevaReceta.medicamento} ${this.nuevaReceta.dosis}`
      ],
      estado: 'Emitida'
    });

    this.mensaje = 'Receta registrada correctamente.';
    this.mostrarFormulario = false;

    this.nuevaReceta = {
      paciente: '',
      diagnostico: '',
      medicamento: '',
      dosis: '',
      frecuencia: '',
      duracion: '',
      indicaciones: ''
    };
  }

  marcarEntregada(receta: Receta): void {
    receta.estado = 'Entregada';
  }
}