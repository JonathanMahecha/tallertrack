// HU-01: reglas de validación de los datos de una orden de servicio.
const PLACA = /^[A-Z]{3}\d{3}$/;      // Placa colombiana de vehículo particular: ABC123
const TELEFONO = /^\d{10}$/;          // Celular colombiano: 10 dígitos

// Devuelve un mensaje de error, o null si los datos son válidos.
export function validarOrden({ placa, telefono }) {
  if (placa !== undefined && !PLACA.test(String(placa).toUpperCase())) {
    return "La placa debe tener 3 letras y 3 números (ej. ABC123)";
  }
  if (telefono && !TELEFONO.test(String(telefono))) {
    return "El teléfono debe tener 10 dígitos";
  }
  return null;
}
