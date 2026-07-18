import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Cita, EstadoCita } from '../../models/cita';
import { Paciente } from '../../models/paciente';
import { CitaService } from '../../services/cita';
import { PacienteService } from '../../services/paciente';

interface CitaVista extends Cita {
  pacienteNombre: string;
  pacienteCedula: string;
}

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './citas.html',
  styleUrl: './citas.css'
})
export class Citas implements OnInit {
  citas: Cita[] = [];
  pacientes: Paciente[] = [];

  busqueda = '';
  filtroEstado = 'Todos';
  filtroFecha = '';

  constructor(
    private citaService: CitaService,
    private pacienteService: PacienteService
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.citas = this.citaService.obtenerTodas();
    this.pacientes = this.pacienteService.obtenerTodos();
  }

  get citasFiltradas(): CitaVista[] {
    const termino = this.busqueda.toLowerCase().trim();

    return this.citas
      .map((cita) => this.crearCitaVista(cita))
      .filter((cita) => {
        const texto =
          `${cita.pacienteNombre} ${cita.pacienteCedula} ${cita.motivo}`
            .toLowerCase();

        const coincideBusqueda =
          !termino || texto.includes(termino);

        const coincideEstado =
          this.filtroEstado === 'Todos' ||
          cita.estado === this.filtroEstado;

        const coincideFecha =
          !this.filtroFecha || cita.fecha === this.filtroFecha;

        return coincideBusqueda && coincideEstado && coincideFecha;
      })
      .sort((a, b) => {
        const fechaA = `${a.fecha}T${a.hora}`;
        const fechaB = `${b.fecha}T${b.hora}`;

        return fechaA.localeCompare(fechaB);
      });
  }

  obtenerPaciente(pacienteId: number): Paciente | undefined {
    return this.pacientes.find(
      (paciente) => paciente.id === pacienteId
    );
  }

  crearCitaVista(cita: Cita): CitaVista {
    const paciente = this.obtenerPaciente(cita.pacienteId);

    return {
      ...cita,
      pacienteNombre: paciente
        ? `${paciente.nombres} ${paciente.apellidos}`
        : 'Paciente no encontrado',
      pacienteCedula: paciente?.cedula ?? 'Sin cédula'
    };
  }

  cambiarEstado(cita: Cita, estado: EstadoCita): void {
    this.citaService.cambiarEstado(cita.id, estado);
    this.cargarDatos();
  }

  eliminarCita(cita: CitaVista): void {
    const confirmar = confirm(
      `¿Está seguro de eliminar la cita de ${cita.pacienteNombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.citaService.eliminar(cita.id);
    this.cargarDatos();
  }

  limpiarFiltros(): void {
    this.busqueda = '';
    this.filtroEstado = 'Todos';
    this.filtroFecha = '';
  }
}