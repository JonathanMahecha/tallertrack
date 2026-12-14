import { Link } from "react-router-dom";
export default function NoEncontrada() {
  return (
    <section className="detalle">
      <h2>Página no encontrada</h2>
      <p className="subtitulo">La dirección que buscas no existe.</p>
      <p><Link className="boton" to="/">Ir al inicio</Link></p>
    </section>
  );
}
