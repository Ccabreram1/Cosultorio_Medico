import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Paciente } from '../../models/paciente';
import { PacienteService } from '../../services/paciente';

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './pacientes.html',
  styleUrl: './pacientes.css'
})
export class Pacientes implements OnInit {
  pacientes: Paciente[] = [];
  busqueda = '';
  filtroEstado = 'Todos';

  constructor(private pacienteService: PacienteService) {}

  ngOnInit(): void {
    this.cargarPacientes();
  }

  get pacientesFiltrados(): Paciente[] {
    const termino = this.busqueda.toLowerCase().trim();

    return this.pacientes.filter((paciente) => {
      const texto =
        `${paciente.nombres} ${paciente.apellidos} ${paciente.cedula}`
          .toLowerCase();

      const coincideBusqueda =
        !termino || texto.includes(termino);

      const coincideEstado =
        this.filtroEstado === 'Todos' ||
        paciente.estado === this.filtroEstado;

      return coincideBusqueda && coincideEstado;
    });
  }

  cargarPacientes(): void {
    this.pacientes = this.pacienteService.obtenerTodos();
  }

  cambiarEstado(paciente: Paciente): void {
    this.pacienteService.cambiarEstado(paciente.id);
    this.cargarPacientes();
  }

  eliminarPaciente(paciente: Paciente): void {
    const confirmar = confirm(
      `¿Está seguro de eliminar a ${paciente.nombres} ${paciente.apellidos}?`
    );

    if (!confirmar) {
      return;
    }

    this.pacienteService.eliminar(paciente.id);
    this.cargarPacientes();
  }
}