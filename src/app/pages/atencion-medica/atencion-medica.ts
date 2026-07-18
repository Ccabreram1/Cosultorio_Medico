import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Cita } from '../../models/cita';
import {
  ConsultaMedica,
  SignosVitales
} from '../../models/consulta-medica';
import { Paciente } from '../../models/paciente';

import { CitaService } from '../../services/cita';
import { ConsultaMedicaService } from '../../services/consulta-medica';
import { PacienteService } from '../../services/paciente';

@Component({
  selector: 'app-atencion-medica',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './atencion-medica.html',
  styleUrl: './atencion-medica.css'
})
export class AtencionMedica implements OnInit {
  citaId = 0;

  cita?: Cita;
  paciente?: Paciente;

  mensaje = '';
  cargando = true;
  consultaExistente = false;

  signosVitales: SignosVitales = {
    peso: null,
    estatura: null,
    temperatura: null,
    presionArterial: '',
    frecuenciaCardiaca: null,
    saturacionOxigeno: null
  };

  consulta: Omit<ConsultaMedica, 'id'> = {
    citaId: 0,
    pacienteId: 0,
    fecha: '',
    hora: '',
    medico: '',
    motivoConsulta: '',
    sintomas: '',
    signosVitales: this.signosVitales,
    diagnostico: '',
    tratamiento: '',
    observaciones: '',
    proximaCita: ''
  };

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private citaService: CitaService,
    private pacienteService: PacienteService,
    private consultaService: ConsultaMedicaService
  ) {}

  ngOnInit(): void {
    this.citaId = Number(
      this.route.snapshot.paramMap.get('citaId')
    );

    if (!this.citaId) {
      this.mensaje = 'La cita seleccionada no es válida.';
      this.cargando = false;
      return;
    }

    this.cargarInformacion();
  }

  cargarInformacion(): void {
    this.cita = this.citaService.obtenerPorId(this.citaId);

    if (!this.cita) {
      this.mensaje = 'La cita no fue encontrada.';
      this.cargando = false;
      return;
    }

    this.paciente = this.pacienteService.obtenerPorId(
      this.cita.pacienteId
    );

    if (!this.paciente) {
      this.mensaje =
        'No se encontró el paciente relacionado con la cita.';
      this.cargando = false;
      return;
    }

    const consultaAnterior =
      this.consultaService.obtenerPorCita(this.citaId);

    if (consultaAnterior) {
      this.consultaExistente = true;

      const { id, ...datosConsulta } = consultaAnterior;
      this.consulta = datosConsulta;
      this.signosVitales = datosConsulta.signosVitales;
      this.consulta.signosVitales = this.signosVitales;
    } else {
      this.prepararConsultaNueva();
    }

    this.cargando = false;
  }

  prepararConsultaNueva(): void {
    if (!this.cita || !this.paciente) {
      return;
    }

    this.consulta = {
      citaId: this.cita.id,
      pacienteId: this.paciente.id,
      fecha: this.cita.fecha,
      hora: this.cita.hora,
      medico: this.cita.medico,
      motivoConsulta: this.cita.motivo,
      sintomas: '',
      signosVitales: this.signosVitales,
      diagnostico: '',
      tratamiento: '',
      observaciones: '',
      proximaCita: ''
    };
  }

  calcularImc(): string {
    const peso = this.signosVitales.peso;
    const estaturaCentimetros = this.signosVitales.estatura;

    if (
      peso === null ||
      estaturaCentimetros === null ||
      peso <= 0 ||
      estaturaCentimetros <= 0
    ) {
      return 'No disponible';
    }

    const estaturaMetros = estaturaCentimetros / 100;
    const imc = peso / (estaturaMetros * estaturaMetros);

    return imc.toFixed(2);
  }

  guardarAtencion(): void {
    this.mensaje = '';

    if (!this.cita || !this.paciente) {
      this.mensaje =
        'No se pudo obtener la información de la cita.';
      return;
    }

    if (!this.consulta.sintomas.trim()) {
      this.mensaje = 'Ingrese los síntomas del paciente.';
      return;
    }

    if (!this.consulta.diagnostico.trim()) {
      this.mensaje = 'Ingrese el diagnóstico médico.';
      return;
    }

    if (!this.consulta.tratamiento.trim()) {
      this.mensaje = 'Ingrese el tratamiento indicado.';
      return;
    }

    this.consulta.signosVitales = {
      ...this.signosVitales
    };

    const consultaAnterior =
      this.consultaService.obtenerPorCita(this.citaId);

    if (consultaAnterior) {
      this.consultaService.actualizar(
        consultaAnterior.id,
        this.consulta
      );

      this.mensaje =
        'Atención médica actualizada correctamente.';
    } else {
      this.consultaService.guardar(this.consulta);

      this.mensaje =
        'Atención médica registrada correctamente.';
    }

    this.citaService.cambiarEstado(
      this.citaId,
      'Atendida'
    );

    setTimeout(() => {
      this.router.navigate([
        '/historia-clinica',
        this.paciente?.id
      ]);
    }, 1000);
  }
}