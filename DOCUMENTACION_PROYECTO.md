# Documentación Técnica del Proyecto: Despacho RECOPE

Este documento detalla la arquitectura, estructura de archivos y logros alcanzados en el **Sprint 1 (Alambrado General)** del sistema de control y despacho de combustible para RECOPE.

---

## 1. Resumen Ejecutivo del Sprint 1

En este primer Sprint se ha construido el **esqueleto completo ("alambrado")** de la aplicación, conectando el Frontend en React SPA con el Backend en .NET 8 Minimal APIs.

### Logros Principales:
- ✅ **Definición de Arquitectura:** Implementación de la pila exigida en el pliego (.NET 8 Minimal APIs por capas + React SPA + SQL Server + SAP Integration).
- ✅ **Backend (.NET 8 Minimal APIs):** Mapeo de 5 grupos de endpoints REST (`/api/v1/auth`, `/api/v1/catalogos`, `/api/v1/auditoria`, `/api/v1/turnos`, `/api/v1/sap`) utilizando sintaxis moderna y ligera.
- ✅ **Frontend (React SPA):** Construcción de las **5 pantallas inspiradas en Stitch.io** con la paleta de colores corporativa (#0B192C Azul Marino, #FFD700 Dorado, #F5F7FA Fondo Claro).
- ✅ **Servicio de Datos Mock (`IMockDataService`):** Alambrado de respuestas JSON estructuradas para navegación interactiva sin requerir conexiones activas a base de datos en esta fase.
- ✅ **Protección y Ciberseguridad:** Configuración de `.gitignore` para prevenir la fuga accidental de secretos (`.env`), carpetas de compilación (`bin/`, `obj/`) y dependencias (`node_modules/`).

---

## 2. Estructura de Archivos del Proyecto

```text
aeropuertos/
├── GEMINI.md                            <-- Reglas arquitectónicas del repositorio
├── .gitignore                           <-- Exclusión de archivos sensibles y binarios
├── guia_desarrollo_sap_dotnet_react.md   <-- Guía paso a paso para desarrolladores SAP
├── DOCUMENTACION_PROYECTO.md            <-- Este documento
│
├── backend/                             <-- API RESTful C# (.NET 8 Minimal APIs)
│   ├── backend.csproj                   <-- Proyecto C# con paquetes Swagger/OpenAPI
│   ├── Program.cs                       <-- Servidor, CORS, Swagger y ruteo
│   ├── Models/
│   │   └── Models.cs                    <-- DTOs (ProductoDto, TurnoDto, SapEndpointDto, etc.)
│   ├── Services/
│   │   └── MockDataService.cs           <-- Datos simulados de prueba
│   └── Endpoints/
│       ├── AuthEndpoints.cs             <-- POST /api/v1/auth/login
│       ├── CatalogosEndpoints.cs        <-- GET /api/v1/catalogos/productos
│       ├── AuditoriaEndpoints.cs        <-- GET /api/v1/auditoria/kpis, /logs
│       ├── TurnosEndpoints.cs           <-- GET /api/v1/turnos, /personal
│       └── SapEndpoints.cs              <-- GET /api/v1/sap/status, /endpoints
│
└── frontend/                            <-- SPA React (TypeScript + Tailwind)
    ├── package.json                     <-- Dependencias Frontend
    ├── index.html                       <-- HTML de la SPA
    └── src/
        ├── types.ts                     <-- Interfaces TypeScript
        ├── api.ts                       <-- Cliente fetch de la Minimal API
        ├── index.css                    <-- Estilos y paleta corporativa
        ├── main.tsx                     <-- Entrada React DOM
        ├── App.tsx                      <-- Contenedor y enrutador principal
        ├── components/
        │   ├── Sidebar.tsx              <-- Menú lateral corporativo
        │   └── Header.tsx               <-- Barra superior con estado
        └── pages/
            ├── LoginPage.tsx            <-- Pantalla 1: Login Corporativo
            ├── CatalogosPage.tsx        <-- Pantalla 2: Mantenimiento de Catálogos
            ├── AuditoriaPage.tsx        <-- Pantalla 3: Centro de Auditoría
            ├── TurnosPage.tsx           <-- Pantalla 4: Gestión de Turnos y Equipos
            └── SapPage.tsx              <-- Pantalla 5: Integración SAP (Panel APIs)
```

---

## 3. Las 5 Pantallas Implementadas

1. **Login Corporativo (`LoginPage.tsx`):**
   - Formulario de autenticación con validación corporativa y credenciales de demostración.
2. **Mantenimiento de Catálogos (`CatalogosPage.tsx`):**
   - Tabla interactiva de productos de combustible (Jet A-1, Av-Gas, Diésel, Súper 95) con densidad, unidad y buscador en tiempo real.
3. **Centro de Auditoría (`AuditoriaPage.tsx`):**
   - Tarjetas KPI con total de eventos, errores, latencia y log de auditoría con niveles (Info, Warning, Exitoso).
4. **Gestión de Turnos y Equipos (`TurnosPage.tsx`):**
   - Tarjetas de turnos (Matutino, Vespertino, Nocturno) y matriz de disponibilidad de personal.
5. **Integración SAP (`SapPage.tsx`):**
   - Monitor de conectores SAP (RFC, OData, REST), latencias, estado de conexiones y métricas.

---

## 4. Guía de Ejecución Local (Paso a Paso)

### Iniciar el Backend (.NET 8):
```bash
cd backend
dotnet restore
dotnet run
```
*Documentación interactiva disponible en:* `https://localhost:7123/swagger`

### Iniciar el Frontend (React SPA):
En una segunda terminal:
```bash
cd frontend
npm install
npm run dev
```
*Acceder a la aplicación web en:* `http://localhost:5173`
