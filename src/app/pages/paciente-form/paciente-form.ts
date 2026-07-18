import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Paciente } from '../../models/paciente';
import { PacienteService } from '../../services/paciente';

@Component({
  selector: 'app-paciente-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './paciente-form.html',
  styleUrl: './paciente-form.css'
})
export class PacienteForm implements OnInit {
  pacienteId: number | null = null;
  esEdicion = false;
  mensaje = '';

  paciente: Omit<Paciente, 'id'> = {
    cedula: '',
    nombres: '',
    apellidos: '',
    fechaNacimiento: '',
    sexo: '',
    telefono: '',
    correo: '',
    direccion: '',
    tipoSangre: '',
    alergias: '',
    antecedentes: '',
    contactoEmergencia: '',
    telefonoEmergencia: '',
    estado: 'Activo'
  };

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private pacienteService: PacienteService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.pacienteId = id;
      this.esEdicion = true;
      this.cargarPaciente(id);
    }
  }

  cargarPaciente(id: number): void {
    const pacienteEncontrado = this.pacienteService.obtenerPorId(id);

    if (!pacienteEncontrado) {
      this.mensaje = 'El paciente no fue encontrado.';
      return;
    }

    const { id: pacienteId, ...datosPaciente } = pacienteEncontrado;
    this.paciente = datosPaciente;
  }

  guardarPaciente(): void {
    if (
      !this.paciente.cedula ||
      !this.paciente.nombres ||
      !this.paciente.apellidos
    ) {
      this.mensaje =
        'Complete la cédula, los nombres y los apellidos.';
      return;
    }

    const pacienteConMismaCedula =
      this.pacienteService.buscarPorCedula(this.paciente.cedula);

    if (
      pacienteConMismaCedula &&
      pacienteConMismaCedula.id !== this.pacienteId
    ) {
      this.mensaje = 'Ya existe un paciente con esa cédula.';
      return;
    }

    if (this.esEdicion && this.pacienteId !== null) {
      this.pacienteService.actualizar(
        this.pacienteId,
        this.paciente
      );

      this.mensaje = 'Paciente actualizado correctamente.';
    } else {
      this.pacienteService.guardar(this.paciente);
      this.mensaje = 'Paciente registrado correctamente.';
    }

    setTimeout(() => {
      this.router.navigate(['/pacientes']);
    }, 800);
  }
  validarTelefonoEmergencia(): void {
    this.paciente.telefonoEmergencia =
      this.paciente.telefonoEmergencia.replace(/\D/g, '').slice(0, 10);
  }
}