import { useState } from "react";
import { Link } from "react-router-dom";
import { useOrdenes } from "../context/OrdenesContext.jsx";
import EstadoBadge from "../components/EstadoBadge.jsx";
import { exportarCsv } from "../utils/exportarCsv.js";
import { diasEnTaller, estaAtrasada, LIMITE_DIAS } from "../utils/fechas.js";

// HU-04: criterios de ordenamiento disponibles para la tabla
const ORDENES = {
  "fecha-asc": { texto: "Fecha de ingreso: más antiguas primero", comparar: (a, b) => a.fechaIngreso.localeCompare(b.fechaIngreso) },
  "fecha-desc": { texto: "Fecha de ingreso: más recientes primero", comparar: (a, b) => b.fechaIngreso.localeCompare(a.fechaIngreso) },
  "costo-desc": { texto: "Costo: mayor a menor", comparar: (a, b) => b.costo - a.costo },
  "costo-asc": { texto: "Costo: menor a mayor", comparar: (a, b) => a.costo - b.costo }
};

export default function ListaOrdenes() {
  const { ordenes, estados, cargando, error } = useOrdenes();
  // useState: estado local del componente para los filtros de búsqueda
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [orden, setOrden] = useState("fecha-asc");

  if (cargando) return <p className="cargando">Cargando órdenes…</p>;
  if (error) return <p className="error">{error}</p>;

  const visibles = ordenes.filter(o =>
    (o.placa + o.cliente).toLowerCase().includes(busqueda.toLowerCase()) &&
    (!filtroEstado || o.estado === filtroEstado)
  ).sort(ORDENES[orden].comparar);   // HU-04: el orden se aplica sobre los resultados filtrados

  return (
    <section>
      <div className="encabezado">
        <div>
          <h2>Órdenes de servicio</h2>
          <p className="subtitulo">Busca, filtra, ordena y exporta las órdenes del taller.</p>
        </div>
        <Link className="boton" to="/ordenes/nueva">+ Nueva orden</Link>
      </div>
      <div className="panel">
      <div className="filtros">
        <input placeholder="Buscar por placa o cliente" value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        <select value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
          <option value="">Todos los estados</option>
          {estados.map(e => <option key={e}>{e}</option>)}
        </select>
        <select value={orden} onChange={e => setOrden(e.target.value)} aria-label="Ordenar por">
          {Object.entries(ORDENES).map(([clave, { texto }]) => <option key={clave} value={clave}>{texto}</option>)}
        </select>
        {/* HU-03: exporta solo las órdenes visibles según la búsqueda y el filtro */}
        <button className="boton secundario" onClick={() => exportarCsv(visibles)} disabled={visibles.length === 0}>⬇ Exportar CSV</button>
        <span className="contador">{visibles.length} de {ordenes.length} órdenes</span>
      </div>
      <div className="tabla-contenedor">
      <table>
        <thead><tr><th>Placa</th><th>Cliente</th><th>Vehículo</th><th>Servicio</th><th>Estado</th><th>Días</th><th></th></tr></thead>
        <tbody>
          {visibles.map(o => (
            <tr key={o.id} className={estaAtrasada(o) ? "atrasada" : ""} title={estaAtrasada(o) ? `Lleva más de ${LIMITE_DIAS} días en el taller` : undefined}>
              <td><span className="placa">{o.placa}</span></td><td>{o.cliente}</td><td>{o.vehiculo}</td><td>{o.servicio}</td>
              <td><EstadoBadge estado={o.estado} /></td>
              <td>{o.estado === "Entregado" ? "—" : diasEnTaller(o.fechaIngreso)}{estaAtrasada(o) && <span className="chip-atraso">atrasada</span>}</td>
              <td><Link className="enlace-detalle" to={`/ordenes/${o.id}`}>Ver detalle →</Link></td>
            </tr>
          ))}
          {visibles.length === 0 && <tr><td colSpan="7" className="vacio">No hay órdenes que coincidan con la búsqueda.</td></tr>}
        </tbody>
      </table>
      </div>
      </div>
    </section>
  );
}
