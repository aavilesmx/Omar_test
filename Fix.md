# Documentación de Correcciones: Ejercicio AlertaCloud CAD

A continuación se detallan las correcciones realizadas al código del ejercicio técnico basándonos en las instrucciones proporcionadas (`CANDIDATE_INSTRUCTIONS.md`). 

El backend y varias configuraciones del frontend ya se encontraban solucionadas, sin embargo, restaban los siguientes bugs en el frontend por corregir:

---

## 🛠️ Correcciones en Frontend

### 1. Bug: Consumo incorrecto de API en consulta (GET vs POST)
- **Problema:** En el servicio `IncidenteService`, el método `consultarIncidente` realizaba una petición HTTP `GET` sin enviar el payload, pero el backend espera un método `POST` y recibir el formulario (`FormConsultaIncidente`) en el cuerpo de la petición.
- **Archivo editado:** `frontend/src/app/services/incidente.service.ts`
- **Código modificado:**
```diff
-  consultarIncidente(form: FormConsultaIncidente): Observable<IncidenteDTO> {
-    return this.http.get<IncidenteDTO>(`${this.API_URL}/consultar`);
-  }
+  consultarIncidente(form: FormConsultaIncidente): Observable<IncidenteDTO> {
+    return this.http.post<IncidenteDTO>(`${this.API_URL}/consultar`, form);
+  }
```

### 2. Bug: Recuperación de estado del router en ciclo de vida incorrecto
- **Problema:** En `IncidentDetailComponent`, la recuperación de la información enviada por el listado (el objeto `incidente`) a través del estado del router, se estaba realizando en el método `ngOnInit()`. Sin embargo, en Angular, `getCurrentNavigation()` de la clase `Router` solo devuelve información cuando se le invoca dentro del `constructor()`. Al hacerlo en el ciclo `ngOnInit`, el resultado era `null` y el usuario era redirigido al listado de nuevo.
- **Archivo editado:** `frontend/src/app/components/incident-detail/incident-detail.component.ts`
- **Código modificado:** Se movió la recuperación del estado al `constructor`.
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

---

## ✅ Resumen del Estado de la Aplicación

Los demás puntos descritos en las instrucciones del candidato ya se encontraban correctamente implementados en la base de código actual:

**Backend (Java/Spring Boot):**
1. **Validación Invertida en Consulta:** En `IncidenteServiceImpl.consultarIncidente()`, la comprobación de nulos ya estaba corregida a `if (incidente == null)`.
2. **Parámetro faltante en Prefolio:** En `IncidenteServiceImpl.generarPrefolio()`, la llamada a `mockRepository.createPrefolio` ya incluía el tercer parámetro requerido (`form.getCreadoPor()`).
3. **Nueva Funcionalidad (Agregar Nota):** Ya estaban implementadas con éxito todas las capas (Controller, Validador y Service) para el endpoint `POST /incidentes/notas`.
4. **Compatibilidad con Java 17**: El archivo `build.gradle` ya tenía corregida la configuración `java { sourceCompatibility = JavaVersion.VERSION_17 ... }`.

**Frontend (Angular):**
1. **Inyección de HttpClient:** `app.config.ts` ya contaba con `provideHttpClient()`.
2. **Navegación al detalle:** El enrutamiento de `incident-list.component.ts` ya redirigía correctamente a la ruta `['/detalle']`.
3. **Nueva Funcionalidad (Notas HTML):** La vista del detalle de incidente (`incident-detail.component.html`) ya contaba con la lógica estructural en HTML para mostrar iterativamente las notas del incidente y mostrar el mensaje "Sin notas registradas" en caso de un listado vacío.

