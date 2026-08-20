using DespachoRecope.Backend.Services;

namespace DespachoRecope.Backend.Endpoints;

public static class SapEndpoints
{
    public static void MapSapEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/sap").WithTags("Integración SAP");

        group.MapGet("/status", (IMockDataService service) =>
        {
            return Results.Ok(service.ObtenerSapStatus());
        })
        .WithName("ObtenerEstadoSap")
        .WithSummary("Obtiene el estado de conexión general con SAP");

        group.MapGet("/endpoints", (IMockDataService service) =>
        {
            return Results.Ok(service.ObtenerSapEndpoints());
        })
        .WithName("ObtenerEndpointsSap")
        .WithSummary("Obtiene la lista de conectores RFC/OData de SAP y sus métricas");
    }
}
