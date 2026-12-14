import { Link } from "react-router-dom";
import { useOrdenes } from "../context/OrdenesContext.jsx";
import { COLORES_ESTADO } from "../components/EstadoBadge.jsx";

export default function Inicio() {
  const { ordenes, estados, cargando, error } = useOrdenes();
  if (cargando) return <p className="cargando">Cargando…</p>;
  if (error) return <p className="error">{error}</p>;

  const enTaller = ordenes.filter(o => o.estado !== "Entregado").length;
  return (
    <section>
      <div className="hero">
        <div>
          <h2>Resumen del taller</h2>
          <p>Consulta en tiempo real el estado de los vehículos y las órdenes de servicio de Mecánica Rápida S.A.S.</p>
        </div>
        <Link className="boton" to="/ordenes/nueva">+ Registrar vehículo</Link>
      </div>
      <div className="tarjetas">
        <div className="tarjeta destacada"><strong>{ordenes.length}</strong><span>Órdenes registradas</span></div>
        <div className="tarjeta destacada"><strong>{enTaller}</strong><span>Vehículos en el taller</span></div>
        {estados.map(e => (
          <div className="tarjeta" key={e} style={{ "--color": COLORES_ESTADO[e] }}><strong>{ordenes.filter(o => o.estado === e).length}</strong><span>{e}</span></div>
        ))}
      </div>
      <Link className="boton secundario" to="/ordenes">Ver todas las órdenes →</Link>
    </section>
  );
}
