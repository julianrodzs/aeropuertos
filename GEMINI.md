# Reglas de Desarrollo del Proyecto: Despacho RECOPE

Este proyecto sigue las especificaciones técnicas del pliego de condiciones de RECOPE y las siguientes decisiones arquitectónicas:

## 1. Pila Tecnológica
- **Backend:** C# en **.NET 8 LTS** usando **Minimal APIs** estructurado por capas (`Endpoints/`, `Services/`, `Models/`, `Data/`).
- **Frontend:** **SPA en React** (TypeScript, Vite, CSS/Tailwind) inspirada en las pantallas de Stitch.
- **Base de Datos:** **Microsoft SQL Server** mediante **Entity Framework Core 8**. No se permite SQL dinámico sin parametrizar (Regla de ciberseguridad).
- **Documentación API:** OpenAPI / Swagger nativo en .NET 8 (`/swagger`).
- **Integración:** Capa de servicios REST / OData / RFC para conectar con SAP.

## 2. Convenciones de Código Backend (Minimal APIs)
- Organizar endpoints usando métodos de extensión `IEndpointRouteBuilder` y `app.MapGroup("/api/v1/...")`.
- Mantener la separación de responsabilidades: los Endpoints solo mapean solicitudes y respuestas; la lógica de negocio debe residir en `Services/`.
- Inyección de dependencias estricta mediante interfaces (`ICatalogoService`, `ISapIntegrationService`).

## 3. Convenciones de Código Frontend (React SPA)
- Paleta de colores corporativa: Azul Marino (#0B192C), Dorado (#FFD700), Fondo claro (#F5F7FA).
- Consumo de endpoints mediante `fetch` o `axios` dirigidos a las Minimal APIs (`/api/v1/...`).
