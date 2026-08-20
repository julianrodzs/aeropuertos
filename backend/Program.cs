using DespachoRecope.Backend.Endpoints;
using DespachoRecope.Backend.Services;

var builder = WebApplication.CreateBuilder(args);

// --- Configuración de Servicios ---
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
    {
        Title = "API Despacho RECOPE - Minimal APIs",
        Version = "v1",
        Description = "API RESTful para el sistema de despacho de combustible e integración SAP de RECOPE."
    });
});

// Registrar servicio Mock para Sprint 1
builder.Services.AddSingleton<IMockDataService, MockDataService>();

// Configurar Habilitación de CORS para React SPA
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// --- Middleware Pipeline ---
if (app.Environment.IsDevelopment() || true)
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "API Despacho RECOPE v1");
    });
}

app.UseCors("AllowReactApp");

// --- Mapeo de Minimal APIs (Organizado por Módulos) ---
app.MapAuthEndpoints();
app.MapCatalogosEndpoints();
app.MapAuditoriaEndpoints();
app.MapTurnosEndpoints();
app.MapSapEndpoints();

app.Run();
