# TallerTrack

Aplicación web para gestionar las órdenes de servicio del taller automotriz **Mecánica Rápida S.A.S.** (caso académico).
Proyecto de la asignatura *Electiva – Desarrollo de aplicaciones web* y versionado en *Mantenimiento de software*, Corporación Universitaria Iberoamericana.

**Autor:** Jonathan David Mahecha Hita

## Tecnologías
| Capa | Tecnologías |
|---|---|
| Back-end | Node.js, Express, API REST, Swagger (OpenAPI 3) |
| Front-end | ReactJS (Vite), Hooks, Context API, Axios, React Router |

## Cómo ejecutarlo
Requisito: Node.js 18 o superior.

**1. Back-end**
cd backend

npm install

npm start
- API: http://localhost:4000/api/ordenes
- Documentación Swagger: http://localhost:4000/api-docs

**2. Front-end** (en otra terminal)
- API: http://localhost:4000/api/ordenes
- Documentación Swagger: http://localhost:4000/api-docs

**2. Front-end** (en otra terminal)
cd frontend

npm install

npm run dev
- Aplicación: http://localhost:5173

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | /api/ordenes | Lista las órdenes (filtro opcional `?estado=`) |
| GET | /api/ordenes/:id | Detalle de una orden |
| POST | /api/ordenes | Crea una orden (valida placa y teléfono, HU-01) |
| PUT | /api/ordenes/:id | Actualiza una orden |
| DELETE | /api/ordenes/:id | Elimina una orden |
| GET | /api/estados | Estados posibles de una orden |
| GET | /api/resumen | Resumen del taller (HU-02) |

## Historias de usuario
Las cinco historias de usuario implementadas, con su tipo de mantenimiento, están en [HISTORIAS_USUARIO.md](HISTORIAS_USUARIO.md).

> Nota: los datos se guardan en memoria para la demostración; al reiniciar el servidor vuelven a los de ejemplo.
