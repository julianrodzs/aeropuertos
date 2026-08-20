using DespachoRecope.Backend.Models;
using DespachoRecope.Backend.Services;

namespace DespachoRecope.Backend.Endpoints;

public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/auth").WithTags("Autenticación");

        group.MapPost("/login", (LoginRequest request, IMockDataService service) =>
        {
            var result = service.Autenticar(request);
            if (!result.Exitoso)
                return Results.BadRequest(result);

            return Results.Ok(result);
        })
        .WithName("LoginCorporativo")
        .WithSummary("Inicia sesión en la plataforma de Despacho RECOPE");
    }
}
