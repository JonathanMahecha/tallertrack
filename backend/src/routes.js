import { Router } from "express";
import { ordenes, nuevoId, ESTADOS } from "./data.js";
import { validarOrden } from "./validaciones.js";

const router = Router();

/**
 * @openapi
 * components:
 *   schemas:
 *     Orden:
 *       type: object
 *       required: [placa, cliente, vehiculo, servicio]
 *       properties:
 *         id: { type: integer, example: 1 }
 *         placa: { type: string, example: "ABC123" }
 *         cliente: { type: string, example: "María Gómez" }
 *         telefono: { type: string, example: "3001234567" }
 *         vehiculo: { type: string, example: "Chevrolet Spark 2018" }
 *         servicio: { type: string, example: "Cambio de aceite y filtros" }
 *         estado: { type: string, enum: ["Recibido", "En diagnóstico", "En reparación", "Listo para entrega", "Entregado"] }
 *         costo: { type: number, example: 180000 }
 *         fechaIngreso: { type: string, format: date, example: "2026-11-24" }
 */

/**
 * @openapi
 * /api/ordenes:
 *   get:
 *     summary: Lista las órdenes de servicio
 *     tags: [Órdenes]
 *     parameters:
 *       - in: query
 *         name: estado
 *         schema: { type: string }
 *         description: Filtra por estado
 *     responses:
 *       200:
 *         description: Lista de órdenes
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/Orden' } }
 */
router.get("/ordenes", (req, res) => {
  const { estado } = req.query;
  res.json(estado ? ordenes.filter(o => o.estado === estado) : ordenes);
});

/**
 * @openapi
 * /api/ordenes/{id}:
 *   get:
 *     summary: Obtiene una orden por su id
 *     tags: [Órdenes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Orden encontrada }
 *       404: { description: La orden no existe }
 */
router.get("/ordenes/:id", (req, res) => {
  const orden = ordenes.find(o => o.id === Number(req.params.id));
  if (!orden) return res.status(404).json({ mensaje: "La orden no existe" });
  res.json(orden);
});

/**
 * @openapi
 * /api/ordenes:
 *   post:
 *     summary: Crea una nueva orden de servicio
 *     tags: [Órdenes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/Orden' }
 *     responses:
 *       201: { description: Orden creada }
 *       400: { description: Faltan campos obligatorios, o la placa o el teléfono no son válidos }
 */
router.post("/ordenes", (req, res) => {
  const { placa, cliente, telefono = "", vehiculo, servicio, costo = 0 } = req.body;
  if (!placa || !cliente || !vehiculo || !servicio) {
    return res.status(400).json({ mensaje: "Placa, cliente, vehículo y servicio son obligatorios" });
  }
  const errorValidacion = validarOrden({ placa, telefono });
  if (errorValidacion) return res.status(400).json({ mensaje: errorValidacion });
  const orden = {
    id: nuevoId(), placa: placa.toUpperCase(), cliente, telefono, vehiculo, servicio,
    estado: "Recibido", costo: Number(costo), fechaIngreso: new Date().toISOString().slice(0, 10)
  };
  ordenes.push(orden);
  res.status(201).json(orden);
});

/**
 * @openapi
 * /api/ordenes/{id}:
 *   put:
 *     summary: Actualiza una orden (por ejemplo, su estado)
 *     tags: [Órdenes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/Orden' }
 *     responses:
 *       200: { description: Orden actualizada }
 *       400: { description: Estado, placa o teléfono no válidos }
 *       404: { description: La orden no existe }
 */
router.put("/ordenes/:id", (req, res) => {
  const orden = ordenes.find(o => o.id === Number(req.params.id));
  if (!orden) return res.status(404).json({ mensaje: "La orden no existe" });
  if (req.body.estado && !ESTADOS.includes(req.body.estado)) {
    return res.status(400).json({ mensaje: "Estado no válido" });
  }
  const errorValidacion = validarOrden(req.body);
  if (errorValidacion) return res.status(400).json({ mensaje: errorValidacion });
  const { id, ...cambios } = req.body;   // el id no se puede modificar
  if (cambios.placa) cambios.placa = String(cambios.placa).toUpperCase();
  Object.assign(orden, cambios);
  res.json(orden);
});

/**
 * @openapi
 * /api/ordenes/{id}:
 *   delete:
 *     summary: Elimina una orden
 *     tags: [Órdenes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204: { description: Orden eliminada }
 *       404: { description: La orden no existe }
 */
router.delete("/ordenes/:id", (req, res) => {
  const i = ordenes.findIndex(o => o.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ mensaje: "La orden no existe" });
  ordenes.splice(i, 1);
  res.status(204).end();
});

/**
 * @openapi
 * /api/estados:
 *   get:
 *     summary: Lista los estados posibles de una orden
 *     tags: [Catálogos]
 *     responses:
 *       200: { description: Lista de estados }
 */
router.get("/estados", (req, res) => res.json(ESTADOS));

/**
 * @openapi
 * /api/resumen:
 *   get:
 *     summary: Resumen del taller (HU-02)
 *     description: Totales de órdenes, vehículos en taller, cantidad por estado, valor total y valor pendiente por cobrar.
 *     tags: [Reportes]
 *     responses:
 *       200:
 *         description: Resumen calculado
 *         content:
 *           application/json:
 *             example:
 *               totalOrdenes: 3
 *               enTaller: 3
 *               porEstado: { "Recibido": 1, "En diagnóstico": 0, "En reparación": 1, "Listo para entrega": 1, "Entregado": 0 }
 *               valorTotal: 550000
 *               valorPendiente: 550000
 */
router.get("/resumen", (req, res) => {
  const porEstado = Object.fromEntries(ESTADOS.map(e => [e, ordenes.filter(o => o.estado === e).length]));
  const pendientes = ordenes.filter(o => o.estado !== "Entregado");
  res.json({
    totalOrdenes: ordenes.length,
    enTaller: pendientes.length,
    porEstado,
    valorTotal: ordenes.reduce((suma, o) => suma + o.costo, 0),
    valorPendiente: pendientes.reduce((suma, o) => suma + o.costo, 0)
  });
});

export default router;
