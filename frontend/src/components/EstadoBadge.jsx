// Componente reutilizable: muestra el estado de una orden con un color
const colores = {
  "Recibido": "#64748b", "En diagnóstico": "#d97706", "En reparación": "#2563eb",
  "Listo para entrega": "#16a34a", "Entregado": "#0f172a"
};
export default function EstadoBadge({ estado }) {
  return <span className="badge" style={{ background: colores[estado] || "#64748b" }}>{estado}</span>;
}
