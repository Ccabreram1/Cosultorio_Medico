export interface SignosVitales {
  peso: number | null;
  estatura: number | null;
  temperatura: number | null;
  presionArterial: string;
  frecuenciaCardiaca: number | null;
  saturacionOxigeno: number | null;
}

export interface ConsultaMedica {
  id: number;
  citaId: number;
  pacienteId: number;
  fecha: string;
  hora: string;
  medico: string;
  motivoConsulta: string;
  sintomas: string;
  signosVitales: SignosVitales;
  diagnostico: string;
  tratamiento: string;
  observaciones: string;
  proximaCita: string;
}