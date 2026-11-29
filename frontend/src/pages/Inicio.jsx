import { Link } from "react-router-dom";
import { useOrdenes } from "../context/OrdenesContext.jsx";

export default function Inicio() {
  const { ordenes, estados, cargando, error } = useOrdenes();
  if (cargando) return <p>Cargando…</p>;
  if (error) return <p className="error">{error}</p>;

  const enTaller = ordenes.filter(o => o.estado !== "Entregado").length;
  return (
    <section>
      <h2>Resumen del taller</h2>
      <div className="tarjetas">
        <div className="tarjeta"><strong>{ordenes.length}</strong><span>Órdenes registradas</span></div>
        <div className="tarjeta"><strong>{enTaller}</strong><span>Vehículos en el taller</span></div>
        {estados.map(e => (
          <div className="tarjeta" key={e}><strong>{ordenes.filter(o => o.estado === e).length}</strong><span>{e}</span></div>
        ))}
      </div>
      <Link className="boton" to="/ordenes/nueva">+ Registrar vehículo</Link>
    </section>
  );
}
