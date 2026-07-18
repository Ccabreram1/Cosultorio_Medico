import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Cita } from '../../models/cita';
import { Paciente } from '../../models/paciente';
import { CitaService } from '../../services/cita';
import { PacienteService } from '../../services/paciente';

@Component({
  selector: 'app-cita-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cita-form.html',
  styleUrl: './cita-form.css'
})
export class CitaForm implements OnInit {
  citaId: number | null = null;
  esEdicion = false;
  mensaje = '';

  pacientes: Paciente[] = [];

  medicos = [
    'Dr. Gabriel Torres',
    'Dra. Andrea López'
  ];

  cita: Omit<Cita, 'id'> = {
    pacienteId: 0,
    fecha: '',
    hora: '',
    motivo: '',
    medico: '',
    observaciones: '',
    estado: 'Pendiente'
  };

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private citaService: CitaService,
    private pacienteService: PacienteService
  ) {}

  ngOnInit(): void {
    this.cargarPacientes();

    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.citaId = id;
      this.esEdicion = true;
      this.cargarCita(id);
    }
  }

  cargarPacientes(): void {
    this.pacientes = this.pacienteService
      .obtenerTodos()
      .filter((paciente) => paciente.estado === 'Activo');
  }

  cargarCita(id: number): void {
    const citaEncontrada = this.citaService.obtenerPorId(id);

    if (!citaEncontrada) {
      this.mensaje = 'La cita no fue encontrada.';
      return;
    }

    const { id: citaId, ...datosCita } = citaEncontrada;
    this.cita = datosCita;
  }

  guardarCita(): void {
    this.mensaje = '';

    if (!this.cita.pacienteId) {
      this.mensaje = 'Seleccione un paciente.';
      return;
    }

    if (!this.cita.fecha || !this.cita.hora) {
      this.mensaje = 'Seleccione la fecha y la hora de la cita.';
      return;
    }

    if (!this.cita.motivo.trim()) {
      this.mensaje = 'Ingrese el motivo de la cita.';
      return;
    }

    if (!this.cita.medico) {
      this.mensaje = 'Seleccione el médico.';
      return;
    }

    const existeConflicto =
      this.citaService.existeConflictoHorario(
        this.cita.fecha,
        this.cita.hora,
        this.cita.medico,
        this.citaId ?? undefined
      );

    if (existeConflicto) {
      this.mensaje =
        'El médico ya tiene una cita programada en esa fecha y hora.';
      return;
    }

    if (this.esEdicion && this.citaId !== null) {
      this.citaService.actualizar(this.citaId, this.cita);
      this.mensaje = 'Cita actualizada correctamente.';
    } else {
      this.citaService.guardar(this.cita);
      this.mensaje = 'Cita registrada correctamente.';
    }

    setTimeout(() => {
      this.router.navigate(['/citas']);
    }, 800);
  }
}