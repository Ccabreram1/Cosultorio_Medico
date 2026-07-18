import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface CitaResumen {
  hora: string;
  paciente: string;
  motivo: string;
  estado: string;
}


@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  estadisticas = [
    {
      titulo: 'Pacientes registrados',
      valor: 128,
      icono: 'bi-people-fill',
      clase: 'blue'
    },
    {
      titulo: 'Citas para hoy',
      valor: 8,
      icono: 'bi-calendar-check-fill',
      clase: 'purple'
    },
    {
      titulo: 'Consultas atendidas',
      valor: 5,
      icono: 'bi-stethoscope',
      clase: 'green'
    },
    {
      titulo: 'Recetas emitidas',
      valor: 3,
      icono: 'bi-file-medical-fill',
      clase: 'orange'
    }
  ];

  citas: CitaResumen[] = [
    {
      hora: '09:00',
      paciente: 'Juan Pérez',
      motivo: 'Control general',
      estado: 'Confirmada'
    },
    {
      hora: '10:00',
      paciente: 'María López',
      motivo: 'Dolor de cabeza',
      estado: 'Confirmada'
    },
    {
      hora: '11:00',
      paciente: 'Carlos Mora',
      motivo: 'Control preventivo',
      estado: 'Pendiente'
    },
    {
      hora: '12:00',
      paciente: 'Ana Torres',
      motivo: 'Revisión',
      estado: 'Cancelada'
    },
    {
      hora: '14:00',
      paciente: 'Luis Ortiz',
      motivo: 'Dolor lumbar',
      estado: 'Confirmada'
    }
  ];
}
