namespace DespachoRecope.Backend.Models;

// --- DTOs Autenticación ---
public record LoginRequest(string Usuario, string Password);
public record LoginResponse(bool Exitoso, string Mensaje, string Token, string NombreUsuario, string Rol);

// --- DTOs Catálogos ---
public record ProductoDto(
    string Codigo,
    string Nombre,
    string Categoria,
    decimal Densidad,
    string Unidad,
    string Estado
);

// --- DTOs Auditoría ---
public record AuditoriaKpiDto(
    int TotalEventosHoy,
    int ErroresCriticos,
    double TiempoPromedioMs,
    string UltimoRespaldo
);

public record AuditoriaLogDto(
    int Id,
    string FechaHora,
    string Usuario,
    string Accion,
    string Modulo,
    string Nivel
);

// --- DTOs Turnos y Equipos ---
public record PersonalDto(
    int Id,
    string Nombre,
    string Rol,
    string TurnoAsignado,
    string Estado
);

public record TurnoDto(
    string Id,
    string NombreTurno,
    string Horario,
    string LiderCargo,
    int TotalPersonal,
    string EstadoOperativo
);

// --- DTOs Integración SAP ---
public record SapEndpointDto(
    string Id,
    string Nombre,
    string Tipo, // RFC, OData, REST
    string UltimaEjecucion,
    string Estado, // Activo, Advertencia, Error
    int LatenciaMs,
    int RegistrosProcesados
);

public record SapStatusDto(
    string EstadoConexion,
    int ApisActivas,
    int TotalLlamadasHoy,
    int Errores24h
);
