import axios from "axios";

// Instancia de Axios con la URL base de la API (configurable con la variable de entorno VITE_API_URL)
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 8000
});

// Funciones que encapsulan cada petición HTTP a la API REST
export const obtenerOrdenes = () => api.get("/ordenes").then(r => r.data);
export const obtenerOrden = (id) => api.get(`/ordenes/${id}`).then(r => r.data);
export const crearOrden = (datos) => api.post("/ordenes", datos).then(r => r.data);
export const actualizarOrden = (id, cambios) => api.put(`/ordenes/${id}`, cambios).then(r => r.data);
export const eliminarOrden = (id) => api.delete(`/ordenes/${id}`);
export const obtenerEstados = () => api.get("/estados").then(r => r.data);
