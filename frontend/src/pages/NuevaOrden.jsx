import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOrdenes } from "../context/OrdenesContext.jsx";

const vacio = { placa: "", cliente: "", telefono: "", vehiculo: "", servicio: "", costo: "" };

export default function NuevaOrden() {
  const { crear } = useOrdenes();
  const navegar = useNavigate();                 // Navegación programática después de guardar
  const [form, setForm] = useState(vacio);       // useState para los campos del formulario
  const [mensaje, setMensaje] = useState("");

  const cambiar = e => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async e => {
    e.preventDefault();
    if (!/^[A-Za-z]{3}\d{3}$/.test(form.placa)) return setMensaje("La placa debe tener 3 letras y 3 números (ej. ABC123).");
    try {
      const orden = await crear({ ...form, costo: Number(form.costo) || 0 });
      navegar(`/ordenes/${orden.id}`);           // Redirige al detalle de la orden creada
    } catch (err) {
      setMensaje(err.response?.data?.mensaje || "No se pudo guardar la orden.");
    }
  };

  return (
    <section>
      <div className="encabezado">
        <div>
          <h2>Registrar vehículo</h2>
          <p className="subtitulo">Crea una nueva orden de servicio. La placa debe tener 3 letras y 3 números.</p>
        </div>
      </div>
      <form onSubmit={enviar} className="formulario">
        <label>Placa<input name="placa" value={form.placa} onChange={cambiar} required maxLength={6} placeholder="ABC123" /></label>
        <label>Cliente<input name="cliente" value={form.cliente} onChange={cambiar} required /></label>
        <label>Teléfono<input name="telefono" value={form.telefono} onChange={cambiar} placeholder="3001234567" /></label>
        <label>Vehículo<input name="vehiculo" value={form.vehiculo} onChange={cambiar} placeholder="Marca, modelo y año" required /></label>
        <label className="completo">Servicio solicitado<textarea name="servicio" value={form.servicio} onChange={cambiar} required /></label>
        <label>Costo estimado (COP)<input name="costo" type="number" min="0" value={form.costo} onChange={cambiar} /></label>
        {mensaje && <p className="error">{mensaje}</p>}
        <button className="boton" type="submit">Guardar orden</button>
      </form>
    </section>
  );
}
