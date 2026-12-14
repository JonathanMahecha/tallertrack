import { useParams, useNavigate, Link } from "react-router-dom";
import { useOrdenes } from "../context/OrdenesContext.jsx";
import EstadoBadge from "../components/EstadoBadge.jsx";
import { diasEnTaller, estaAtrasada } from "../utils/fechas.js";

export default function DetalleOrden() {
  const { id } = useParams();                     // Lee el parámetro :id de la URL
  const navegar = useNavigate();
  const { ordenes, estados, cargando, cambiarEstado, eliminar } = useOrdenes();
  if (cargando) return <p className="cargando">Cargando…</p>;

  const orden = ordenes.find(o => o.id === Number(id));
  if (!orden) return <p>La orden no existe. <Link to="/ordenes">Volver al listado</Link></p>;

  const borrar = async () => {
    if (window.confirm(`¿Eliminar la orden del vehículo ${orden.placa}?`)) { await eliminar(orden.id); navegar("/ordenes"); }
  };

  return (
    <section className="detalle">
      <div className="detalle-cabecera">
        <h2>Orden #{orden.id} <span className="placa">{orden.placa}</span></h2>
        <EstadoBadge estado={orden.estado} />
      </div>
      <dl>
        <dt>Cliente</dt><dd>{orden.cliente} ({orden.telefono || "sin teléfono"})</dd>
        <dt>Vehículo</dt><dd>{orden.vehiculo}</dd>
        <dt>Servicio</dt><dd>{orden.servicio}</dd>
        <dt>Costo estimado</dt><dd>${orden.costo.toLocaleString("es-CO")}</dd>
        <dt>Fecha de ingreso</dt><dd>{orden.fechaIngreso}</dd>
        <dt>Días en el taller</dt>
        <dd className={estaAtrasada(orden) ? "texto-atrasado" : ""}>
          {orden.estado === "Entregado" ? "Vehículo entregado" : `${diasEnTaller(orden.fechaIngreso)} día(s)`}
          {estaAtrasada(orden) && " — atrasado"}
        </dd>
      </dl>
      <label className="cambio-estado">Actualizar estado:{" "}
        <select value={orden.estado} onChange={e => cambiarEstado(orden.id, e.target.value)}>
          {estados.map(e => <option key={e}>{e}</option>)}
        </select>
      </label>
      <div className="acciones">
        <Link to="/ordenes">← Volver</Link>
        <button className="peligro" onClick={borrar}>Eliminar orden</button>
      </div>
    </section>
  );
}
