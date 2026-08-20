using DespachoRecope.Backend.Services;

namespace DespachoRecope.Backend.Endpoints;

public static class TurnosEndpoints
{
    public static void MapTurnosEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/turnos").WithTags("Gestión de Turnos y Equipos");

        group.MapGet("/", (IMockDataService service) =>
        {
            return Results.Ok(service.ObtenerTurnos());
        })
        .WithName("ObtenerTurnos")
        .WithSummary("Obtiene los turnos de trabajo configurados");

        group.MapGet("/personal", (IMockDataService service) =>
        {
            return Results.Ok(service.ObtenerPersonal());
        })
        .WithName("ObtenerPersonalDisponibilidad")
        .WithSummary("Obtiene la lista de personal disponible para asignación");
    }
}
