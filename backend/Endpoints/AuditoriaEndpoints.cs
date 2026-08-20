using DespachoRecope.Backend.Services;

namespace DespachoRecope.Backend.Endpoints;

public static class AuditoriaEndpoints
{
    public static void MapAuditoriaEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/auditoria").WithTags("Centro de Auditoría");

        group.MapGet("/kpis", (IMockDataService service) =>
        {
            return Results.Ok(service.ObtenerAuditoriaKpis());
        })
        .WithName("ObtenerAuditoriaKpis")
        .WithSummary("Obtiene los indicadores KPI globales del sistema de despacho");

        group.MapGet("/logs", (IMockDataService service) =>
        {
            return Results.Ok(service.ObtenerAuditoriaLogs());
        })
        .WithName("ObtenerAuditoriaLogs")
        .WithSummary("Obtiene el registro reciente de eventos y auditoría del sistema");
    }
}
