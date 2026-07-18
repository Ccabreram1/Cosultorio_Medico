import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ConsultaMedica } from '../../models/consulta-medica';
import { Paciente } from '../../models/paciente';

import { ConsultaMedicaService } from '../../services/consulta-medica';
import { PacienteService } from '../../services/paciente';

@Component({
  selector: 'app-historia-clinica',
  standalone: true,
  imports: [],
  templateUrl: './historia-clinica.html',
  styleUrl: './historia-clinica.css'
})
export class HistoriaClinica implements OnInit {
  pacienteId = 0;
  paciente?: Paciente;
  consultas: ConsultaMedica[] = [];

  consultaSeleccionada: ConsultaMedica | null = null;
  mensaje = '';

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private pacienteService: PacienteService,
    private consultaService: ConsultaMedicaService
  ) {}

  ngOnInit(): void {
    this.pacienteId = Number(
      this.route.snapshot.paramMap.get('pacienteId')
    );

    if (!this.pacienteId) {
      this.mensaje = 'El paciente seleccionado no es válido.';
      return;
    }

    this.cargarHistoria();
  }

  cargarHistoria(): void {
    this.paciente =
      this.pacienteService.obtenerPorId(this.pacienteId);

    if (!this.paciente) {
      this.mensaje = 'El paciente no fue encontrado.';
      return;
    }

    this.consultas =
      this.consultaService.obtenerPorPaciente(this.pacienteId);
  }

  seleccionarConsulta(consulta: ConsultaMedica): void {
    this.consultaSeleccionada = consulta;
  }

  cerrarDetalle(): void {
    this.consultaSeleccionada = null;
  }

  calcularImc(consulta: ConsultaMedica): string {
    const peso = consulta.signosVitales.peso;
    const estatura = consulta.signosVitales.estatura;

    if (
      peso === null ||
      estatura === null ||
      peso <= 0 ||
      estatura <= 0
    ) {
      return 'No registrado';
    }

    const estaturaMetros = estatura / 100;
    const imc = peso / (estaturaMetros * estaturaMetros);

    return imc.toFixed(2);
  }
}