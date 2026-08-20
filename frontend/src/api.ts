import { Producto, AuditoriaKpi, AuditoriaLog, Turno, Personal, SapStatus, SapEndpoint } from './types';

const API_BASE = 'http://localhost:5000/api/v1'; // Ajustable según puerto de dotnet run

// Mock Data local de respaldo para preview rápido
const MOCK_PRODUCTOS: Producto[] = [
  { codigo: 'JET-A1', nombre: 'Gasolina Aviación Jet A-1', categoria: 'Combustible Aviación', densidad: 0.804, unidad: 'Litros', estado: 'Activo' },
  { codigo: 'AV-GAS', nombre: 'Gasolina Aviación 100LL', categoria: 'Combustible Aviación', densidad: 0.720, unidad: 'Litros', estado: 'Activo' },
  { codigo: 'DIESEL-50', nombre: 'Diésel Ultra Bajo Azufre', categoria: 'Combustible Terrestre', densidad: 0.840, unidad: 'Litros', estado: 'Activo' },
  { codigo: 'GAS-95', nombre: 'Gasolina Súper 95 Octanos', categoria: 'Combustible Terrestre', densidad: 0.745, unidad: 'Litros', estado: 'Activo' },
  { codigo: 'KEROSENE', nombre: 'Kerosene Industrial', categoria: 'Solventes', densidad: 0.790, unidad: 'Litros', estado: 'Inactivo' }
];

export async function fetchProductos(): Promise<Producto[]> {
  try {
    const res = await fetch(`${API_BASE}/catalogos/productos`);
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn('API backend no detectada, usando mock data');
  }
  return MOCK_PRODUCTOS;
}

export async function fetchAuditoriaKpis(): Promise<AuditoriaKpi> {
  try {
    const res = await fetch(`${API_BASE}/auditoria/kpis`);
    if (res.ok) return await res.json();
  } catch (e) {}
  return { totalEventosHoy: 14208, erroresCriticos: 3, tiempoPromedioMs: 42.5, ultimoRespaldo: 'Hoy, 04:30 AM' };
}

export async function fetchAuditoriaLogs(): Promise<AuditoriaLog[]> {
  try {
    const res = await fetch(`${API_BASE}/auditoria/logs`);
    if (res.ok) return await res.json();
  } catch (e) {}
  return [
    { id: 101, fechaHora: '2026-08-20 12:14:02', usuario: 'Carlos Ruiz', accion: 'Actualización Catálogo', modulo: 'Catálogos', nivel: 'Info' },
    { id: 102, fechaHora: '2026-08-20 11:58:30', usuario: 'Sistema SAP', accion: 'Sincronización OData', modulo: 'Integración SAP', nivel: 'Exitoso' },
    { id: 103, fechaHora: '2026-08-20 10:45:12', usuario: 'Ana Morales', accion: 'Reasignación de Turno', modulo: 'Turnos y Equipos', nivel: 'Warning' }
  ];
}

export async function fetchTurnos(): Promise<Turno[]> {
  try {
    const res = await fetch(`${API_BASE}/turnos`);
    if (res.ok) return await res.json();
  } catch (e) {}
  return [
    { id: 'TURNO-A', nombreTurno: 'Turno Matutino (06:00 - 14:00)', horario: '06:00 - 14:00', liderCargo: 'Carlos Ruiz', totalPersonal: 12, estadoOperativo: 'Operativo' },
    { id: 'TURNO-B', nombreTurno: 'Turno Vespertino (14:00 - 22:00)', horario: '14:00 - 22:00', liderCargo: 'Ana Morales', totalPersonal: 10, estadoOperativo: 'Operativo' }
  ];
}

export async function fetchPersonal(): Promise<Personal[]> {
  try {
    const res = await fetch(`${API_BASE}/turnos/personal`);
    if (res.ok) return await res.json();
  } catch (e) {}
  return [
    { id: 1, nombre: 'Carlos Ruiz', rol: 'Supervisor de Despacho', turnoAsignado: 'Turno Matutino', estado: 'Disponible' },
    { id: 2, nombre: 'Ana Morales', rol: 'Operadora de Tanques', turnoAsignado: 'Turno Vespertino', estado: 'En Turno' }
  ];
}

export async function fetchSapStatus(): Promise<SapStatus> {
  try {
    const res = await fetch(`${API_BASE}/sap/status`);
    if (res.ok) return await res.json();
  } catch (e) {}
  return { estadoConexion: 'ACTIVA', apisActivas: 8, totalLlamadasHoy: 5214, errores24h: 2 };
}

export async function fetchSapEndpoints(): Promise<SapEndpoint[]> {
  try {
    const res = await fetch(`${API_BASE}/sap/endpoints`);
    if (res.ok) return await res.json();
  } catch (e) {}
  return [
    { id: 'EP-01', nombre: 'Z_RECOPE_GET_CATALOGO', tipo: 'RFC', ultimaEjecucion: '2026-08-20 12:00:00', estado: 'Exitoso', latenciaMs: 14, registrosProcesados: 120 },
    { id: 'EP-02', nombre: 'OData_Ordenes_Despacho', tipo: 'OData', ultimaEjecucion: '2026-08-20 12:15:00', estado: 'Exitoso', latenciaMs: 32, registrosProcesados: 450 }
  ];
}
