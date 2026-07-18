import { Injectable } from '@angular/core';
import { ConsultaMedica } from '../models/consulta-medica';

@Injectable({
  providedIn: 'root'
})
export class ConsultaMedicaService {
  private readonly STORAGE_KEY = 'consultorio_consultas';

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
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify([]));
    }
  }

  obtenerTodas(): ConsultaMedica[] {
    if (!this.esNavegador()) {
      return [];
    }

    const datos = localStorage.getItem(this.STORAGE_KEY);

    if (!datos) {
      return [];
    }

    try {
      return JSON.parse(datos) as ConsultaMedica[];
    } catch {
      return [];
    }
  }

  obtenerPorId(id: number): ConsultaMedica | undefined {
    return this.obtenerTodas().find(
      (consulta) => consulta.id === id
    );
  }

  obtenerPorCita(citaId: number): ConsultaMedica | undefined {
    return this.obtenerTodas().find(
      (consulta) => consulta.citaId === citaId
    );
  }

  obtenerPorPaciente(pacienteId: number): ConsultaMedica[] {
    return this.obtenerTodas()
      .filter((consulta) => consulta.pacienteId === pacienteId)
      .sort((a, b) => {
        const fechaA = `${a.fecha}T${a.hora}`;
        const fechaB = `${b.fecha}T${b.hora}`;

        return fechaB.localeCompare(fechaA);
      });
  }

  guardar(
    consulta: Omit<ConsultaMedica, 'id'>
  ): ConsultaMedica {
    const consultas = this.obtenerTodas();

    const nuevaConsulta: ConsultaMedica = {
      ...consulta,
      id: this.generarId(consultas)
    };

    consultas.push(nuevaConsulta);
    this.guardarLista(consultas);

    return nuevaConsulta;
  }

  actualizar(
    id: number,
    datos: Partial<ConsultaMedica>
  ): boolean {
    const consultas = this.obtenerTodas();
    const indice = consultas.findIndex(
      (consulta) => consulta.id === id
    );

    if (indice === -1) {
      return false;
    }

    consultas[indice] = {
      ...consultas[indice],
      ...datos,
      id
    };

    this.guardarLista(consultas);
    return true;
  }

  eliminar(id: number): boolean {
    const consultas = this.obtenerTodas();
    const nuevaLista = consultas.filter(
      (consulta) => consulta.id !== id
    );

    if (nuevaLista.length === consultas.length) {
      return false;
    }

    this.guardarLista(nuevaLista);
    return true;
  }

  private generarId(consultas: ConsultaMedica[]): number {
    if (consultas.length === 0) {
      return 1;
    }

    return (
      Math.max(...consultas.map((consulta) => consulta.id)) + 1
    );
  }

  private guardarLista(consultas: ConsultaMedica[]): void {
    if (!this.esNavegador()) {
      return;
    }

    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(consultas)
    );
  }
}