import { Injectable } from '@angular/core';
import { Cita, EstadoCita } from '../models/cita';

@Injectable({
  providedIn: 'root'
})
export class CitaService {
  private readonly STORAGE_KEY = 'consultorio_citas';

  private readonly citasIniciales: Cita[] = [
    {
      id: 1,
      pacienteId: 1,
      fecha: '2026-07-20',
      hora: '09:00',
      motivo: 'Control general',
      medico: 'Dr. Gabriel Torres',
      observaciones: 'Paciente debe acudir en ayunas.',
      estado: 'Confirmada'
    },
    {
      id: 2,
      pacienteId: 2,
      fecha: '2026-07-20',
      hora: '10:30',
      motivo: 'Dolor de cabeza',
      medico: 'Dra. Andrea López',
      observaciones: '',
      estado: 'Pendiente'
    }
  ];

  constructor() {
    this.inicializarDatos();
  }

  private esNavegador(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof localStorage !== 'undefined'
    );
  }

  private inicializarDatos(): void {
    if (!this.esNavegador()) {
      return;
    }

    const datos = localStorage.getItem(this.STORAGE_KEY);

    if (!datos) {
      this.guardarLista(this.citasIniciales);
    }
  }

  obtenerTodas(): Cita[] {
    if (!this.esNavegador()) {
      return this.citasIniciales;
    }

    const datos = localStorage.getItem(this.STORAGE_KEY);

    if (!datos) {
      return [];
    }

    try {
      return JSON.parse(datos) as Cita[];
    } catch {
      return [];
    }
  }

  obtenerPorId(id: number): Cita | undefined {
    return this.obtenerTodas().find((cita) => cita.id === id);
  }

  guardar(cita: Omit<Cita, 'id'>): Cita {
    const citas = this.obtenerTodas();

    const nuevaCita: Cita = {
      ...cita,
      id: this.generarId(citas)
    };

    citas.push(nuevaCita);
    this.guardarLista(citas);

    return nuevaCita;
  }

  actualizar(id: number, datos: Partial<Cita>): boolean {
    const citas = this.obtenerTodas();
    const indice = citas.findIndex((cita) => cita.id === id);

    if (indice === -1) {
      return false;
    }

    citas[indice] = {
      ...citas[indice],
      ...datos,
      id
    };

    this.guardarLista(citas);
    return true;
  }

  cambiarEstado(id: number, estado: EstadoCita): boolean {
    return this.actualizar(id, { estado });
  }

  eliminar(id: number): boolean {
    const citas = this.obtenerTodas();
    const nuevaLista = citas.filter((cita) => cita.id !== id);

    if (nuevaLista.length === citas.length) {
      return false;
    }

    this.guardarLista(nuevaLista);
    return true;
  }

  existeConflictoHorario(
    fecha: string,
    hora: string,
    medico: string,
    citaIgnoradaId?: number
  ): boolean {
    return this.obtenerTodas().some((cita) => {
      return (
        cita.id !== citaIgnoradaId &&
        cita.fecha === fecha &&
        cita.hora === hora &&
        cita.medico === medico &&
        cita.estado !== 'Cancelada'
      );
    });
  }

  obtenerPorPaciente(pacienteId: number): Cita[] {
    return this.obtenerTodas().filter(
      (cita) => cita.pacienteId === pacienteId
    );
  }

  private generarId(citas: Cita[]): number {
    if (citas.length === 0) {
      return 1;
    }

    return Math.max(...citas.map((cita) => cita.id)) + 1;
  }

  private guardarLista(citas: Cita[]): void {
    if (!this.esNavegador()) {
      return;
    }

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(citas));
  }
}