const taskService = require("../services/task.service");

const PRIORITIES = new Set(["high", "medium", "low"]);

function obtenerTodas(req, res) {
  res.json(taskService.obtenerTodas());
}

function crearTarea(req, res, next) {
  const { text, priority = "medium" } = req.body || {};
  if (
    typeof text !== "string" ||
    !text.trim() ||
    text.trim().length > 120 ||
    !PRIORITIES.has(priority)
  ) {
    return res.status(400).json({
      error: "La tarea requiere un texto de hasta 120 caracteres y una prioridad válida",
    });
  }

  try {
    const task = taskService.crearTarea({ text, priority });
    return res.status(201).json(task);
  } catch (error) {
    return next(error);
  }
}

function eliminarTarea(req, res, next) {
  try {
    taskService.eliminarTarea(req.params.id);
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
}

function actualizarTarea(req, res, next) {
  const changes = req.body;
  const allowedFields = new Set(["text", "priority", "done"]);
  if (
    !changes ||
    typeof changes !== "object" ||
    Array.isArray(changes) ||
    Object.keys(changes).length === 0 ||
    Object.keys(changes).some((field) => !allowedFields.has(field)) ||
    ("text" in changes &&
      (typeof changes.text !== "string" ||
        !changes.text.trim() ||
        changes.text.trim().length > 120)) ||
    ("priority" in changes && !PRIORITIES.has(changes.priority)) ||
    ("done" in changes && typeof changes.done !== "boolean")
  ) {
    return res.status(400).json({ error: "Los cambios de la tarea no son válidos" });
  }

  const normalizedChanges = { ...changes };
  if (typeof normalizedChanges.text === "string") {
    normalizedChanges.text = normalizedChanges.text.trim();
  }

  try {
    return res.json(taskService.actualizarTarea(req.params.id, normalizedChanges));
  } catch (error) {
    return next(error);
  }
}

function reordenarTareas(req, res, next) {
  const { ids } = req.body || {};
  if (!Array.isArray(ids) || ids.some((id) => typeof id !== "string")) {
    return res.status(400).json({ error: "Se requiere una lista de IDs válida" });
  }

  try {
    return res.json(taskService.reordenarTareas(ids));
  } catch (error) {
    return next(error);
  }
}

function eliminarCompletadas(req, res) {
  taskService.eliminarCompletadas();
  return res.status(204).end();
}

module.exports = {
  obtenerTodas,
  crearTarea,
  eliminarTarea,
  actualizarTarea,
  reordenarTareas,
  eliminarCompletadas,
};
