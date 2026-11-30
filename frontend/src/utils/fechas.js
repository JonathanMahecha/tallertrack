// HU-05: utilidades para calcular el tiempo que lleva un vehículo en el taller.
export const LIMITE_DIAS = 5;

// Días completos transcurridos desde la fecha de ingreso (formato AAAA-MM-DD) hasta hoy
export function diasEnTaller(fechaIngreso, hoy = new Date()) {
  const [a, m, d] = fechaIngreso.split("-").map(Number);
  const ingreso = new Date(a, m - 1, d);
  const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  return Math.max(0, Math.round((inicioHoy - ingreso) / 86400000));
}

// Una orden está atrasada si no se ha entregado y supera el límite de días
export const estaAtrasada = orden =>
  orden.estado !== "Entregado" && diasEnTaller(orden.fechaIngreso) > LIMITE_DIAS;
