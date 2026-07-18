export interface Paciente {
  id: number;
  cedula: string;
  nombres: string;
  apellidos: string;
  fechaNacimiento: string;
  sexo: string;
  telefono: string;
  correo: string;
  direccion: string;
  tipoSangre: string;
  alergias: string;
  antecedentes: string;
  contactoEmergencia: string;
  telefonoEmergencia: string;
  estado: 'Activo' | 'Inactivo';
}