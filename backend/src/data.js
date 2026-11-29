// Almacenamiento en memoria (para la demostración académica).
// En producción se reemplaza por PostgreSQL, como se definió en la propuesta.
export const ESTADOS = ["Recibido", "En diagnóstico", "En reparación", "Listo para entrega", "Entregado"];

let siguienteId = 4;
export const ordenes = [
  { id: 1, placa: "ABC123", cliente: "María Gómez", telefono: "3001234567", vehiculo: "Chevrolet Spark 2018", servicio: "Cambio de aceite y filtros", estado: "En reparación", costo: 180000, fechaIngreso: "2026-11-24" },
  { id: 2, placa: "XYZ789", cliente: "Carlos Rodríguez", telefono: "3109876543", vehiculo: "Renault Logan 2020", servicio: "Revisión de frenos", estado: "Recibido", costo: 250000, fechaIngreso: "2026-11-26" },
  { id: 3, placa: "JKL456", cliente: "Andrea López", telefono: "3205551234", vehiculo: "Mazda 3 2019", servicio: "Alineación y balanceo", estado: "Listo para entrega", costo: 120000, fechaIngreso: "2026-11-27" }
];
export const nuevoId = () => siguienteId++;
