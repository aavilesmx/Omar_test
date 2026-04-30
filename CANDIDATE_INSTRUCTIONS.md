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

### Verificar que todo funcionagra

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



## OK
**1. Validación — `ValidarFormService.validarNota(FormNota form)`**  
Valida que `uuid`, `idOrganizacion`, `nota` y `creadoPor` no sean nulos ni blancos.  
Sigue el mismo patrón que `validarPrefolio` que ya está implementado.


## OK
**2. Servicio — `IncidenteServiceImpl.agregarNota(FormNota form)`**  
Implementa el método llamando a `mockRepository.addNota(...)`.  
Devuelve `Mono.empty()` si el incidente no existe, o `Mono.just(resultado)` si sí.  
Sigue el patrón de `consultarIncidente` (ya corregido).

## OK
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







****
build.gradle 
****

sourceCompatibility = '17' /// Original

/// Fix: Spring Boot 3.2.3 requires Java 17 or later, so we need to set the source and target compatibility to Java 17.
/// Agregar Java{} Seccion.



java {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
}



/// Error: al ejecutar. createPrefolio

C:\Dev01\Test01\exercise\backend\src\main\java\com\promad\incidentes\service\IncidenteServiceImpl.java:57: error: method createPrefolio in class MockIncidenteRepository cannot be applied to given types;



        PrefolioDTO prefolio;
        try {
            prefolio = mockRepository.createPrefolio(
                    form.getUuid(),
                    form.getIdOrigen() ,  
                    form.getCreadoPor() // Faltaba este parametro / // el DTO pide 3 parametros.

            );

/// Error: en la Validación

        // Si el insidente trae datos regresa un NULO !!! 

        if (incidente == null) {
            return Mono.empty();
        }

        /* 
        if (incidente != null) {
            return Mono.empty();
        }
        */
        return Mono.just(incidente);



---

### Validacion del Endpoint

- Consulta
curl -s -X POST http://localhost:8080/incidentes/consultar -H "Content-Type: application/json" -d '{"uuid":"org-001","idOrganizacion":"ORG-CDMX"}' | jq .


- Post de la NOTA 
curl -s -X POST http://localhost:8080/incidentes/notas -H "Content-Type: application/json" -d '{
"uuid": "org-001",
"idOrganizacion": "ORG-CDMX",
"nota": "Se enviaron unidades de apoyo.",
"creadoPor": "operador03"
}'


****

PS C:\Dev01> curl -s -X POST http://localhost:8080/incidentes/consultar -H "Content-Type: application/json" -d '{"uuid":"org-001","idOrganizacion":"ORG-CDMX"}' 
{"id":1,"uuid":"org-001","folio":"CAD-2026-001","motivo":"Accidente vial","estado":"ACTIVO","prioridad":"ALTA","direccion":"Av. Insurgentes Sur 1234, CDMX","creadoPor":"operador01","fechaCreacion":"2026-04-22T09:15:00","idOrganizacion":"ORG-CDMX","notas":[]}

PS C:\Dev01> curl -s -X POST http://localhost:8080/incidentes/notas -H "Content-Type: application/json" -d '{  
>> "uuid": "org-001",                           
>> "idOrganizacion": "ORG-CDMX",
>> "nota": "Se enviaron unidades de apoyo.",
>> "creadoPor": "operador03"
>> }'
{"id":1,"uuid":"org-001","folio":"CAD-2026-001","motivo":"Accidente vial","estado":"ACTIVO","prioridad":"ALTA","direccion":"Av. Insurgentes Sur 1234, CDMX","creadoPor":"operador01","fechaCreacion":"2026-04-22T09:15:00","idOrganizacion":"ORG-CDMX","notas":[{"id":100,"texto":"Se enviaron unidades de apoyo.","creadoPor":"operador03","fechaCreacion":"2026-04-27T15:50:07"}]}

PS C:\Dev01> curl -s -X POST http://localhost:8080/incidentes/consultar -H "Content-Type: application/json" -d '{"uuid":"org-001","idOrganizacion":"ORG-CDMX"}'
{"id":1,"uuid":"org-001","folio":"CAD-2026-001","motivo":"Accidente vial","estado":"ACTIVO","prioridad":"ALTA","direccion":"Av. Insurgentes Sur 1234, CDMX","creadoPor":"operador01","fechaCreacion":"2026-04-22T09:15:00","idOrganizacion":"ORG-CDMX","notas":[{"id":100,"texto":"Se enviaron unidades de apoyo.","creadoPor":"operador03","fechaCreacion":"2026-04-27T15:50:07"}]}
PS C:\Dev01> 
****




### FRONTEND- Angular

/// Faltan archivos de la instalacion de Angular (esta parcial), 
La isntalacion podria ROMPER la configuracion del proyecto actual 
Seria necesario re-hacer la RUTAS

opcion 1 - un nuevo directorio y copiar los archivos faltantes.
opcion 2 - instalar anguar y rehacer lo necesario 

---> Opcion 2
--- Forzar la instalacion de NMP y Angular.
USE IA para forzar la configuracion de Angular, Regenero los archivos angular.json y los archivos correspondientes a TypeScrip
De igual forma se genero el archivo Index.html.

*** FIX ***

- **Archivo editado:** `frontend/src/app/services/incidente.service.ts`
Este metodo tenia un GET se corrigio por un POST
consultarIncidente(form: FormConsultaIncidente): Observable<IncidenteDTO> 
{
    return this.http.post<IncidenteDTO>(`${this.API_URL}/consultar`, form);
}


- **Archivo editado:** `frontend/src/app/app.config.ts`
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; /// Fataba esta linea
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
  ],
};


- **Archivo editado:** `frontend/src/app/components/incident-detail/incident-detail.component.ts`
Se ajusto el constructor, esto no se si fue por la recuperacion de angular o un error a corregir 

```diff
-  constructor(
-    private router: Router,
-    private incidenteService: IncidenteService,
-  ) {}
-
-  ngOnInit(): void {
-    // Recover the incident passed from the list view via router state
-    const nav = this.router.getCurrentNavigation();
-    this.incidente = nav?.extras?.state?.['incidente'] ?? null;
-
-    if (!this.incidente) {
-      // Fallback if navigated directly (e.g., after page refresh)
-      this.router.navigate(['/']);
-    }
-  }
+  constructor(
+    private router: Router,
+    private incidenteService: IncidenteService,
+  ) {
+    // Recover the incident passed from the list view via router state
+    const nav = this.router.getCurrentNavigation();
+    this.incidente = nav?.extras?.state?.['incidente'] ?? null;
+  }
+
+  ngOnInit(): void {
+    if (!this.incidente) {
+      // Fallback if navigated directly (e.g., after page refresh)
+      this.router.navigate(['/']);
+    }
+  }
```