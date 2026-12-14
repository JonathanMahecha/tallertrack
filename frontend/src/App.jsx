import { NavLink, Route, Routes } from "react-router-dom";
import Inicio from "./pages/Inicio.jsx";
import ListaOrdenes from "./pages/ListaOrdenes.jsx";
import NuevaOrden from "./pages/NuevaOrden.jsx";
import DetalleOrden from "./pages/DetalleOrden.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";

export default function App() {
  return (
    <>
      <header className="barra">
        <div className="marca">
          <span className="logo">🔧</span>
          <div>
            <h1>TallerTrack</h1>
            <small>Mecánica Rápida S.A.S.</small>
          </div>
        </div>
        {/* NavLink marca automáticamente el enlace de la página activa */}
        <nav>
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/ordenes" end>Órdenes</NavLink>
          <NavLink to="/ordenes/nueva">Nueva orden</NavLink>
        </nav>
      </header>
      <main>
        {/* Rutas: cada URL muestra un componente distinto sin recargar la página */}
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/ordenes" element={<ListaOrdenes />} />
          <Route path="/ordenes/nueva" element={<NuevaOrden />} />
          <Route path="/ordenes/:id" element={<DetalleOrden />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <footer className="pie">TallerTrack · Gestión de órdenes de servicio · Mecánica Rápida S.A.S.</footer>
    </>
  );
}
