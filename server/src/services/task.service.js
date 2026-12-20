const { randomUUID } = require("node:crypto");

let tasks = [];

function obtenerTodas() {
  return tasks.map((task) => ({ ...task }));
}

function crearTarea(data) {
  const task = {
    id: randomUUID(),
    text: data.text.trim(),
    priority: data.priority,
    done: false,
    createdAt: new Date().toISOString(),
  };
  tasks.unshift(task);
  return { ...task };
}

function eliminarTarea(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    throw new Error("NOT_FOUND");
  }
  tasks.splice(index, 1);
}

function actualizarTarea(id, changes) {
  const task = tasks.find((item) => item.id === id);
  if (!task) {
    throw new Error("NOT_FOUND");
  }
  Object.assign(task, changes);
  return { ...task };
}

function reordenarTareas(ids) {
  if (ids.length !== tasks.length || new Set(ids).size !== tasks.length) {
    throw new Error("INVALID_ORDER");
  }

  const byId = new Map(tasks.map((task) => [task.id, task]));
  if (ids.some((id) => !byId.has(id))) {
    throw new Error("INVALID_ORDER");
  }

  tasks = ids.map((id) => byId.get(id));
  return obtenerTodas();
}

function eliminarCompletadas() {
  const previousCount = tasks.length;
  tasks = tasks.filter((task) => !task.done);
  return previousCount - tasks.length;
}

module.exports = {
  obtenerTodas,
  crearTarea,
  eliminarTarea,
  actualizarTarea,
  reordenarTareas,
  eliminarCompletadas,
};
