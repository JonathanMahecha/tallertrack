import { createContext, useContext, useEffect, useReducer } from "react";
import * as api from "../api/cliente.js";

// Context API: crea un "canal" para compartir el estado de las órdenes sin pasar props por cada nivel
const OrdenesContext = createContext(null);

const estadoInicial = { ordenes: [], estados: [], cargando: true, error: null };

// useReducer: toda la lógica de cambio de estado queda centralizada en una función pura
function reducer(estado, accion) {
  switch (accion.type) {
    case "CARGA_EXITOSA":
      return { ...estado, ordenes: accion.ordenes, estados: accion.estados, cargando: false, error: null };
    case "ERROR":
      return { ...estado, cargando: false, error: accion.mensaje };
    case "AGREGAR":
      return { ...estado, ordenes: [...estado.ordenes, accion.orden] };
    case "ACTUALIZAR":
      return { ...estado, ordenes: estado.ordenes.map(o => (o.id === accion.orden.id ? accion.orden : o)) };
    case "ELIMINAR":
      return { ...estado, ordenes: estado.ordenes.filter(o => o.id !== accion.id) };
    default:
      return estado;
  }
}

export function OrdenesProvider({ children }) {
  const [estado, dispatch] = useReducer(reducer, estadoInicial);

  // useEffect: carga los datos desde la API una sola vez, cuando el componente se monta
  useEffect(() => {
    Promise.all([api.obtenerOrdenes(), api.obtenerEstados()])
      .then(([ordenes, estados]) => dispatch({ type: "CARGA_EXITOSA", ordenes, estados }))
      .catch(() => dispatch({ type: "ERROR", mensaje: "No se pudo conectar con la API. ¿Está encendido el backend?" }));
  }, []);

  // Acciones que combinan la petición HTTP con la actualización del estado
  const acciones = {
    crear: async (datos) => { const orden = await api.crearOrden(datos); dispatch({ type: "AGREGAR", orden }); return orden; },
    cambiarEstado: async (id, nuevoEstado) => { const orden = await api.actualizarOrden(id, { estado: nuevoEstado }); dispatch({ type: "ACTUALIZAR", orden }); },
    eliminar: async (id) => { await api.eliminarOrden(id); dispatch({ type: "ELIMINAR", id }); }
  };

  return <OrdenesContext.Provider value={{ ...estado, ...acciones }}>{children}</OrdenesContext.Provider>;
}

// useContext envuelto en un hook propio para consumir el contexto desde cualquier componente
export const useOrdenes = () => useContext(OrdenesContext);
