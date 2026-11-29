import { useState } from "react";
import { Link } from "react-router-dom";
import { useOrdenes } from "../context/OrdenesContext.jsx";
import EstadoBadge from "../components/EstadoBadge.jsx";
import { exportarCsv } from "../utils/exportarCsv.js";

export default function ListaOrdenes() {
  const { ordenes, estados, cargando, error } = useOrdenes();
  // useState: estado local del componente para los filtros de búsqueda
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");

  if (cargando) return <p>Cargando órdenes…</p>;
  if (error) return <p className="error">{error}</p>;

  const visibles = ordenes.filter(o =>
    (o.placa + o.cliente).toLowerCase().includes(busqueda.toLowerCase()) &&
    (!filtroEstado || o.estado === filtroEstado)
  );

  return (
    <section>
      <h2>Órdenes de servicio</h2>
      <div className="filtros">
        <input placeholder="Buscar por placa o cliente" value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        <select value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
          <option value="">Todos los estados</option>
          {estados.map(e => <option key={e}>{e}</option>)}
        </select>
        {/* HU-03: exporta solo las órdenes visibles según la búsqueda y el filtro */}
        <button className="boton" onClick={() => exportarCsv(visibles)} disabled={visibles.length === 0}>Exportar CSV</button>
      </div>
      <table>
        <thead><tr><th>Placa</th><th>Cliente</th><th>Vehículo</th><th>Servicio</th><th>Estado</th><th></th></tr></thead>
        <tbody>
          {visibles.map(o => (
            <tr key={o.id}>
              <td>{o.placa}</td><td>{o.cliente}</td><td>{o.vehiculo}</td><td>{o.servicio}</td>
              <td><EstadoBadge estado={o.estado} /></td>
              <td><Link to={`/ordenes/${o.id}`}>Ver detalle</Link></td>
            </tr>
          ))}
          {visibles.length === 0 && <tr><td colSpan="6">No hay órdenes que coincidan con la búsqueda.</td></tr>}
        </tbody>
      </table>
    </section>
  );
}
