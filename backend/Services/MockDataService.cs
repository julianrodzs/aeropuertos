using DespachoRecope.Backend.Models;

namespace DespachoRecope.Backend.Services;

public interface IMockDataService
{
    LoginResponse Autenticar(LoginRequest request);
    List<ProductoDto> ObtenerProductos();
    AuditoriaKpiDto ObtenerAuditoriaKpis();
    List<AuditoriaLogDto> ObtenerAuditoriaLogs();
    List<TurnoDto> ObtenerTurnos();
    List<PersonalDto> ObtenerPersonal();
    SapStatusDto ObtenerSapStatus();
    List<SapEndpointDto> ObtenerSapEndpoints();
}

public class MockDataService : IMockDataService
{
    public LoginResponse Autenticar(LoginRequest request)
    {
        if (request.Usuario == "admin" && request.Password == "admin123")
        {
            return new LoginResponse(true, "Autenticación exitosa", "mock-jwt-token-12345", "Administrador RECOPE", "Operador Senior");
        }
        return new LoginResponse(false, "Credenciales inválidas", "", "", "");
    }

    public List<ProductoDto> ObtenerProductos()
    {
        return new List<ProductoDto>
        {
            new("JET-A1", "Gasolina Aviación Jet A-1", "Combustible Aviación", 0.804m, "Litros", "Activo"),
            new("AV-GAS", "Gasolina Aviación 100LL", "Combustible Aviación", 0.720m, "Litros", "Activo"),
            new("DIESEL-50", "Diésel Ultra Bajo Azufre", "Combustible Terrestre", 0.840m, "Litros", "Activo"),
            new("GAS-95", "Gasolina Súper 95 Octanos", "Combustible Terrestre", 0.745m, "Litros", "Activo"),
            new("KEROSENE", "Kerosene Industrial", "Solventes", 0.790m, "Litros", "Inactivo")
        };
    }

    public AuditoriaKpiDto ObtenerAuditoriaKpis()
    {
        return new AuditoriaKpiDto(
            TotalEventosHoy: 14208,
            ErroresCriticos: 3,
            TiempoPromedioMs: 42.5,
            UltimoRespaldo: "Hoy, 04:30 AM"
        );
    }

    public List<AuditoriaLogDto> ObtenerAuditoriaLogs()
    {
        return new List<AuditoriaLogDto>
        {
            new(101, "2026-08-20 12:14:02", "Carlos Ruiz", "Actualización Catálogo", "Catálogos", "Info"),
            new(102, "2026-08-20 11:58:30", "Sistema SAP", "Sincronización OData", "Integración SAP", "Exitoso"),
            new(103, "2026-08-20 10:45:12", "Ana Morales", "Reasignación de Turno", "Turnos y Equipos", "Warning"),
            new(104, "2026-08-20 09:12:00", "admin", "Inicio de Sesión Corporativo", "Autenticación", "Info")
        };
    }

    public List<TurnoDto> ObtenerTurnos()
    {
        return new List<TurnoDto>
        {
            new("TURNO-A", "Turno Matutino (06:00 - 14:00)", "06:00 - 14:00", "Carlos Ruiz", 12, "Operativo"),
            new("TURNO-B", "Turno Vespertino (14:00 - 22:00)", "14:00 - 22:00", "Ana Morales", 10, "Operativo"),
            new("TURNO-C", "Turno Nocturno (22:00 - 06:00)", "22:00 - 06:00", "Jorge Solano", 8, "Guardia")
        };
    }

    public List<PersonalDto> ObtenerPersonal()
    {
        return new List<PersonalDto>
        {
            new(1, "Carlos Ruiz", "Supervisor de Despacho", "Turno Matutino", "Disponible"),
            new(2, "Ana Morales", "Operadora de Tanques", "Turno Vespertino", "En Turno"),
            new(3, "Jorge Solano", "Técnico de Mantenimiento", "Turno Nocturno", "Descanso"),
            new(4, "Valeria Gomez", "Inspectora de Calidad", "Turno Matutino", "Disponible")
        };
    }

    public SapStatusDto ObtenerSapStatus()
    {
        return new SapStatusDto(
            EstadoConexion: "ACTIVA",
            ApisActivas: 8,
            TotalLlamadasHoy: 5214,
            Errores24h: 2
        );
    }

    public List<SapEndpointDto> ObtenerSapEndpoints()
    {
        return new List<SapEndpointDto>
        {
            new("EP-01", "Z_RECOPE_GET_CATALOGO", "RFC", "2026-08-20 12:00:00", "Exitoso", 14, 120),
            new("EP-02", "OData_Ordenes_Despacho", "OData", "2026-08-20 12:15:00", "Exitoso", 32, 450),
            new("EP-03", "Z_RECOPE_UPDATE_INVENTARIO", "RFC", "2026-08-20 11:30:00", "Exitoso", 28, 15),
            new("EP-04", "REST_Notificacion_Turnos", "REST", "2026-08-20 10:00:00", "En proceso", 110, 8),
            new("EP-05", "Z_RECOPE_SYNC_TANQUES", "RFC", "2026-08-20 09:45:00", "Exitoso", 18, 95)
        };
    }
}
