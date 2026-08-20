using DespachoRecope.Backend.Services;

namespace DespachoRecope.Backend.Endpoints;

public static class CatalogosEndpoints
{
    public static void MapCatalogosEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/catalogos").WithTags("Mantenimiento de Catálogos");

        group.MapGet("/productos", (IMockDataService service) =>
        {
            return Results.Ok(service.ObtenerProductos());
        })
        .WithName("ObtenerProductosCatálogos")
        .WithSummary("Obtiene el listado de productos de combustible para despacho");
    }
}
