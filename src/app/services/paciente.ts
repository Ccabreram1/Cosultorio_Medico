import { Injectable } from '@angular/core';
import { Paciente } from '../models/paciente';

@Injectable({
  providedIn: 'root'
})
export class PacienteService {
  private readonly STORAGE_KEY = 'consultorio_pacientes';

  private pacientesIniciales: Paciente[] = [
    {
      id: 1,
      cedula: '0102030405',
      nombres: 'Juan',
      apellidos: 'Pérez',
      fechaNacimiento: '1985-03-12',
      sexo: 'Masculino',
      telefono: '0991234567',
      correo: 'juan@email.com',
      direccion: 'Cuenca',
      tipoSangre: 'O+',
      alergias: 'Penicilina',
      antecedentes: 'Hipertensión arterial',
      contactoEmergencia: 'María Pérez',
      telefonoEmergencia: '0987654321',
      estado: 'Activo'
    },
    {
      id: 2,
      cedula: '0103040506',
      nombres: 'María',
      apellidos: 'López',
      fechaNacimiento: '1991-08-25',
      sexo: 'Femenino',
      telefono: '0987654321',
      correo: 'maria@email.com',
      direccion: 'Azogues',
      tipoSangre: 'A+',
      alergias: 'Ninguna',
      antecedentes: 'Ninguno',
      contactoEmergencia: 'Carlos López',
      telefonoEmergencia: '0991112233',
      estado: 'Activo'
    }
  ];

  constructor() {
    this.inicializarDatos();
  }

  private esNavegador(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private inicializarDatos(): void {
    if (!this.esNavegador()) {
      return;
    }

    const datos = localStorage.getItem(this.STORAGE_KEY);

    if (!datos) {
      localStorage.setItem(
        this.STORAGE_KEY,
        JSON.stringify(this.pacientesIniciales)
      );
    }
  }

  obtenerTodos(): Paciente[] {
    if (!this.esNavegador()) {
      return this.pacientesIniciales;
    }

    const datos = localStorage.getItem(this.STORAGE_KEY);

    return datos ? JSON.parse(datos) : [];
  }

  obtenerPorId(id: number): Paciente | undefined {
    return this.obtenerTodos().find((paciente) => paciente.id === id);
  }

  buscarPorCedula(cedula: string): Paciente | undefined {
    return this.obtenerTodos().find(
      (paciente) => paciente.cedula === cedula
    );
  }

  guardar(paciente: Omit<Paciente, 'id'>): Paciente {
    const pacientes = this.obtenerTodos();

    const nuevoPaciente: Paciente = {
      ...paciente,
      id: this.generarId(pacientes)
    };

    pacientes.push(nuevoPaciente);
    this.guardarLista(pacientes);

    return nuevoPaciente;
  }

  actualizar(id: number, datosPaciente: Partial<Paciente>): boolean {
    const pacientes = this.obtenerTodos();
    const indice = pacientes.findIndex((paciente) => paciente.id === id);

    if (indice === -1) {
      return false;
    }

    pacientes[indice] = {
      ...pacientes[indice],
      ...datosPaciente,
      id
    };

    this.guardarLista(pacientes);
    return true;
  }

  cambiarEstado(id: number): boolean {
    const pacientes = this.obtenerTodos();
    const paciente = pacientes.find((item) => item.id === id);

    if (!paciente) {
      return false;
    }

    paciente.estado =
      paciente.estado === 'Activo' ? 'Inactivo' : 'Activo';

    this.guardarLista(pacientes);
    return true;
  }

  eliminar(id: number): boolean {
    const pacientes = this.obtenerTodos();
    const nuevaLista = pacientes.filter((paciente) => paciente.id !== id);

    if (nuevaLista.length === pacientes.length) {
      return false;
    }

    this.guardarLista(nuevaLista);
    return true;
  }

  private generarId(pacientes: Paciente[]): number {
    if (pacientes.length === 0) {
      return 1;
    }

    return Math.max(...pacientes.map((paciente) => paciente.id)) + 1;
  }

  private guardarLista(pacientes: Paciente[]): void {
    if (!this.esNavegador()) {
      return;
    }

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(pacientes));
  }
}