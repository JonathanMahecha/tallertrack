import express from "express";
import cors from "cors";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import router from "./routes.js";
import { fileURLToPath } from "url";
import path from "path";

const carpeta = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(cors());            // Permite que el frontend (otro dominio/puerto) consuma la API
app.use(express.json());    // Interpreta el cuerpo de las peticiones en formato JSON

// Documentación OpenAPI generada a partir de los comentarios @openapi de routes.js
const especificacion = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: { title: "TallerTrack API", version: "1.0.0", description: "API REST para gestionar las órdenes de servicio del taller Mecánica Rápida S.A.S." }
  },
  apis: [path.join(carpeta, "routes.js")]   // Ruta absoluta: funciona sin importar desde dónde se ejecute
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(especificacion));
app.get("/api-docs.json", (req, res) => res.json(especificacion));

app.use("/api", router);
app.get("/", (req, res) => res.send("TallerTrack API en funcionamiento. Documentación en /api-docs"));

const PUERTO = process.env.PORT || 4000;
app.listen(PUERTO, () => console.log(`API en http://localhost:${PUERTO} | Swagger en http://localhost:${PUERTO}/api-docs`));
