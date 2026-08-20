export interface Producto {
  codigo: string;
  nombre: string;
  categoria: string;
  densidad: number;
  unidad: string;
  estado: string;
}

export interface AuditoriaKpi {
  totalEventosHoy: number;
  erroresCriticos: number;
  tiempoPromedioMs: number;
  ultimoRespaldo: string;
}

export interface AuditoriaLog {
  id: number;
  fechaHora: string;
  usuario: string;
  accion: string;
  modulo: string;
  nivel: string;
}

export interface Turno {
  id: string;
  nombreTurno: string;
  horario: string;
  liderCargo: string;
  totalPersonal: number;
  estadoOperativo: string;
}

export interface Personal {
  id: number;
  nombre: string;
  rol: string;
  turnoAsignado: string;
  estado: string;
}

export interface SapStatus {
  estadoConexion: string;
  apisActivas: number;
  totalLlamadasHoy: number;
  errores24h: number;
}

export interface SapEndpoint {
  id: string;
  nombre: string;
  tipo: string;
  ultimaEjecucion: string;
  estado: string;
  latenciaMs: number;
  registrosProcesados: number;
}
