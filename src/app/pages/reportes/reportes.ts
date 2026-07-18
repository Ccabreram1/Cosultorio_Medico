import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './reportes.html',
  styleUrl: './reportes.css'
})
export class Reportes {
  fechaInicio = '2026-07-01';
  fechaFin = '2026-07-31';

  indicadores = [
    {
      titulo: 'Consultas realizadas',
      valor: 86,
      variacion: '+12%',
      icono: 'bi-stethoscope'
    },
    {
      titulo: 'Pacientes atendidos',
      valor: 64,
      variacion: '+8%',
      icono: 'bi-people-fill'
    },
    {
      titulo: 'Citas canceladas',
      valor: 9,
      variacion: '-3%',
      icono: 'bi-calendar-x'
    },
    {
      titulo: 'Recetas emitidas',
      valor: 71,
      variacion: '+10%',
      icono: 'bi-file-medical-fill'
    }
  ];

  motivos = [
    { nombre: 'Control general', cantidad: 32, porcentaje: 88 },
    { nombre: 'Dolor de cabeza', cantidad: 20, porcentaje: 65 },
    { nombre: 'Problemas respiratorios', cantidad: 17, porcentaje: 53 },
    { nombre: 'Dolor muscular', cantidad: 11, porcentaje: 35 },
    { nombre: 'Otros', cantidad: 6, porcentaje: 20 }
  ];

  actividadMensual = [
    { mes: 'Feb', consultas: 52 },
    { mes: 'Mar', consultas: 61 },
    { mes: 'Abr', consultas: 55 },
    { mes: 'May', consultas: 72 },
    { mes: 'Jun', consultas: 78 },
    { mes: 'Jul', consultas: 86 }
  ];

  get alturaMaxima(): number {
    return Math.max(...this.actividadMensual.map((item) => item.consultas));
  }

  alturaBarra(valor: number): number {
    return (valor / this.alturaMaxima) * 100;
  }
}