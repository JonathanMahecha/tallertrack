// HU-03: genera y descarga un archivo CSV con las órdenes recibidas.
const COLUMNAS = [
  ["id", "Id"], ["placa", "Placa"], ["cliente", "Cliente"], ["telefono", "Teléfono"],
  ["vehiculo", "Vehículo"], ["servicio", "Servicio"], ["estado", "Estado"],
  ["costo", "Costo (COP)"], ["fechaIngreso", "Fecha de ingreso"]
];

// Encierra el valor entre comillas y duplica las comillas internas (formato CSV estándar)
const celda = valor => `"${String(valor ?? "").replace(/"/g, '""')}"`;

export function exportarCsv(ordenes, nombreArchivo = "ordenes-tallertrack.csv") {
  const filas = [
    COLUMNAS.map(([, titulo]) => celda(titulo)).join(";"),
    ...ordenes.map(o => COLUMNAS.map(([campo]) => celda(o[campo])).join(";"))
  ];
  // El BOM (﻿) hace que Excel reconozca UTF-8 y muestre bien tildes y eñes
  const blob = new Blob(["﻿" + filas.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = nombreArchivo;
  enlace.click();
  URL.revokeObjectURL(url);
}
