export type EstadoCita =
  | 'Pendiente'
  | 'Confirmada'
  | 'Atendida'
  | 'Cancelada';

export interface Cita {
  id: number;
  pacienteId: number;
  fecha: string;
  hora: string;
  motivo: string;
  medico: string;
  observaciones: string;
  estado: EstadoCita;
}