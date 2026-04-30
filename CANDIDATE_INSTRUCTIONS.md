# Ejercicio Técnico — AlertaCloud CAD Platform
**Duración:** 50 minutos  
**Formato:** Sesión en vivo con pantalla compartida

---

## Contexto de negocio

Trabajas en **ms-incidentes-exercise**, un microservicio simplificado de la plataforma de despacho de emergencias AlertaCloud CAD.

Los operadores de centros de comando (C2/C5) reciben llamadas de emergencia, crean incidentes y agregan notas durante la atención. Este microservicio expone tres endpoints REST que el cliente Angular consume:

| Endpoint | Propósito |
|---|---|
| `POST /incidentes/consultar` | Consulta un incidente por UUID y organización |
| `POST /incidentes/prefolio` | Genera un prefolio (referencia previa al folio definitivo) |
| `POST /incidentes/notas` | Agrega una nota a un incidente existente |

El backend está escrito en **Java 17 + Spring Boot 3 (WebFlux)**.  
El frontend está escrito en **Angular 18**.

---

## Datos de prueba (en memoria, sin base de datos)

| UUID | ID Organización | Folio | Motivo |
|---|---|---|---|
| `org-001` | `ORG-CDMX` | CAD-2026-001 | Accidente vial |
| `org-001` | `ORG-CDMX` | CAD-2026-002 | Robo a transeúnte |
| `org-002` | `ORG-GDL` | CAD-2026-050 | Incendio estructural |

---

## Cómo arrancar

### Backend

```bash
cd backend

# Opción A — con Gradle instalado globalmente
gradle wrapper --gradle-version 8.5
./gradlew bootRun

# Opción B — si ya tienes el wrapper
./gradlew bootRun
```

El servidor arranca en `http://localhost:8080`.  
Swagger UI disponible en `http://localhost:8080/swagger-ui.html`.

### Frontend

```bash
cd frontend
npm install
npm start        # http://localhost:4200
```

### Verificar que todo funciona

```bash
# Debe devolver 400 (aún hay bugs — lo arreglarás tú)
curl -s -X POST http://localhost:8080/incidentes/consultar \
  -H "Content-Type: application/json" \
  -d '{"uuid":"org-001","idOrganizacion":"ORG-CDMX"}' | jq .

# Ejecutar tests
cd backend && ./gradlew test
```

---

## Tu tarea

### Parte A — Corrección de bugs (≈ 30 minutos)

Hay **6 bugs en total** distribuidos entre el backend y el frontend.

Encuentra y corrige cada uno. Para cada bug:
1. Describe el síntoma en un comentario antes del fix.
2. Aplica el arreglo mínimo necesario.
3. Verifica el resultado: `./gradlew test` (backend) o comprueba en el browser (frontend).

---

### Parte B — Nueva funcionalidad: agregar notas (≈ 20 minutos)

Implementa el flujo completo de `POST /incidentes/notas`:

**1. Validación — `ValidarFormService.validarNota(FormNota form)`**  
Valida que `uuid`, `idOrganizacion`, `nota` y `creadoPor` no sean nulos ni blancos.  
Sigue el mismo patrón que `validarPrefolio` que ya está implementado.

**2. Servicio — `IncidenteServiceImpl.agregarNota(FormNota form)`**  
Implementa el método llamando a `mockRepository.addNota(...)`.  
Devuelve `Mono.empty()` si el incidente no existe, o `Mono.just(resultado)` si sí.  
Sigue el patrón de `consultarIncidente` (ya corregido).

**3. Controlador — `IncidenteController.agregarNota(FormNota form)`**  
Implementa el endpoint siguiendo el mismo patrón que `consultarIncidente`:  
validar → llamar al servicio → mapear a ResponseEntity.

**4. Frontend — `incident-detail.component.html`**  
Muestra la lista de notas (`incidente.notas`) en la vista de detalle.  
Si no hay notas, muestra: "Sin notas registradas."  
Sigue las instrucciones del comentario que ya está en el HTML.

---

## Convenciones del código

Observa el código existente y sigue el mismo estilo:

- El `ValidarFormService` devuelve `null` si el form es válido, `Mono<String>` con JSON si hay errores.
- Los servicios devuelven `Mono<T>`. Usa `Mono.empty()` para "no encontrado", `Mono.just(...)` para éxito.
- En el controlador, el patrón es siempre: validar → llamar al servicio → `.map(...)` → `.defaultIfEmpty(...)`.
- Los TODOs para el candidato tienen el prefijo `TODO (candidate)`.

---

## Entrega

Al terminar la sesión:
1. Haz un commit con tus cambios: `git add . && git commit -m "ejercicio tecnico"`.
2. Sube tu rama: `git push origin <tu-nombre>/ejercicio`.
3. Comparte la URL del MR/PR con el entrevistador.
