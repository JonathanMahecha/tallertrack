# Historias de usuario – TallerTrack

Proyecto: TallerTrack, aplicación web para gestionar las órdenes de servicio del taller automotriz Mecánica Rápida S.A.S.
Asignatura: Mantenimiento de software – Actividad 4 (versionamiento con Git y GitHub).

### Declaración de cambio de proyecto
En la Actividad 2 del módulo se trabajó con CobraYa Cloud, una plataforma SaaS de facturación electrónica de la empresa ficticia CobraYa S.A.S., para analizar la evolución del mantenimiento y estimar sus costos por categoría. Ese escenario fue un caso teórico y no cuenta con código fuente, por lo que no puede versionarse en un repositorio.

Esta actividad exige subir un proyecto funcional, preferiblemente desarrollado en otros módulos del programa. Por esa razón se cambió al proyecto **TallerTrack**, una aplicación web real (API REST en Node.js/Express y front-end en React) para gestionar las órdenes de servicio del taller automotriz Mecánica Rápida S.A.S., desarrollada en la asignatura *Electiva – Desarrollo de aplicaciones web*.

El cambio de proyecto no rompe la continuidad del módulo. Los conceptos de la Actividad 2 (las categorías de mantenimiento del SWEBOK y la ISO/IEC/IEEE 14764 y el software como producto colaborativo) se aplican aquí sobre código real: cada historia de usuario se clasifica según su tipo de mantenimiento y se implementa con control de versiones en GitHub.

| ID | Historia | Rama | Tipo de mantenimiento | Estado |
|---|---|---|---|---|
| HU-01 | Validar placa y teléfono en la API | `feature/hu01-validacion-api` | Preventivo | Implementada |
| HU-02 | Consultar el resumen del taller desde la API | `feature/hu02-resumen-api` | Perfectivo | Implementada |
| HU-03 | Exportar el listado de órdenes a CSV | `feature/hu03-exportar-csv` | Perfectivo | Implementada |
| HU-04 | Ordenar el listado de órdenes | `feature/hu04-ordenar-listado` | Perfectivo | Implementada |
| HU-05 | Ver los días que lleva el vehículo en el taller | `feature/hu05-dias-en-taller` | Perfectivo | Implementada |

### Clasificación según el tipo de mantenimiento
Cada historia se clasifica según las categorías de mantenimiento del SWEBOK y la norma ISO/IEC/IEEE 14764 (Bourque y Fairley, 2014), trabajadas en la Actividad 2 del módulo:

- **Preventivo (HU-01):** la validación de la placa y el teléfono en la API corrige un punto débil antes de que se convierta en falla. Hoy el formulario valida la placa, pero la API acepta cualquier dato si se le envía directamente; esto podría generar registros inconsistentes en producción.
- **Perfectivo (HU-02 a HU-05):** son nuevas funcionalidades que responden a necesidades de los usuarios del taller (reportes, exportación, ordenamiento y control de tiempos), sin que exista un error previo ni un cambio de entorno que las obligue.
- No hay historias de tipo **correctivo**, porque no se reportaron fallas en producción, ni de tipo **adaptativo**, porque no cambió el entorno tecnológico (versiones, plataformas o normas).

Este reparto coincide con lo que plantea la literatura: la mayor parte del esfuerzo de mantenimiento no se dedica a corregir errores, sino a mejorar y prevenir (Bourque y Fairley, 2014).

**Referencia:** Bourque, P., & Fairley, R. E. (Eds.). (2014). *Guide to the Software Engineering Body of Knowledge (SWEBOK), Version 3.0*. IEEE Computer Society.

---

## HU-01 · Validar placa y teléfono en la API
*Tipo de mantenimiento: preventivo.*

**Como** administrador del taller, **quiero** que la API rechace órdenes con una placa o un teléfono mal escritos, **para** que la información de los clientes sea confiable aunque alguien use la API sin pasar por el formulario.

**Criterios de aceptación**
1. Si la placa no tiene el formato colombiano de 3 letras y 3 números (ej. ABC123), `POST /api/ordenes` responde 400 con un mensaje claro.
2. Si se envía teléfono y no tiene 10 dígitos, la API responde 400.
3. Una orden con datos válidos se sigue creando con código 201.

**Archivos:** `backend/src/validaciones.js` (nuevo), `backend/src/routes.js`

---

## HU-02 · Consultar el resumen del taller desde la API
*Tipo de mantenimiento: perfectivo.*

**Como** gerente del taller, **quiero** un endpoint que me entregue los totales del taller, **para** conocer de un vistazo cuántos vehículos hay por estado y cuánto dinero hay pendiente por cobrar.

**Criterios de aceptación**
1. `GET /api/resumen` devuelve el total de órdenes, los vehículos en taller, la cantidad por estado, el valor total y el valor pendiente (órdenes no entregadas).
2. El endpoint aparece documentado en Swagger (`/api-docs`).

**Archivos:** `backend/src/routes.js`

---

## HU-03 · Exportar el listado de órdenes a CSV
*Tipo de mantenimiento: perfectivo.*

**Como** recepcionista, **quiero** descargar las órdenes que estoy viendo en un archivo CSV, **para** abrirlas en Excel y compartir reportes con el gerente.

**Criterios de aceptación**
1. En la pantalla de órdenes hay un botón "Exportar CSV".
2. El archivo descargado contiene solo las órdenes visibles según la búsqueda y el filtro de estado.
3. El archivo se abre correctamente en Excel con tildes y eñes (UTF-8 con BOM, separador `;`).

**Archivos:** `frontend/src/utils/exportarCsv.js` (nuevo), `frontend/src/pages/ListaOrdenes.jsx`

---

## HU-04 · Ordenar el listado de órdenes
*Tipo de mantenimiento: perfectivo.*

**Como** recepcionista, **quiero** ordenar la tabla por fecha de ingreso o por costo, **para** atender primero los vehículos más antiguos o identificar los servicios de mayor valor.

**Criterios de aceptación**
1. Un selector permite ordenar por: fecha de ingreso (más antiguas o más recientes primero) y costo (mayor o menor primero).
2. El orden se aplica sobre los resultados filtrados.

**Archivos:** `frontend/src/pages/ListaOrdenes.jsx`

---

## HU-05 · Ver los días que lleva el vehículo en el taller
*Tipo de mantenimiento: perfectivo.*

**Como** jefe de taller, **quiero** ver cuántos días lleva cada vehículo en el taller y que se resalten los que superan 5 días, **para** priorizar los trabajos atrasados.

**Criterios de aceptación**
1. El detalle de la orden muestra "Días en el taller".
2. En el listado, las órdenes no entregadas con más de 5 días se resaltan.
3. Las órdenes entregadas no se resaltan.

**Archivos:** `frontend/src/utils/fechas.js` (nuevo), `frontend/src/pages/DetalleOrden.jsx`, `frontend/src/pages/ListaOrdenes.jsx`, `frontend/src/styles.css`
