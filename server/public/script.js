/* ============================================================
   TaskFlow · script.js
   Estado de interfaz, render, filtros y acciones de tareas
   ============================================================ */
(() => {
  "use strict";

  const api = window.TaskFlowApi;
  let tasks = [];
  let currentFilter = "all";
  let dragId = null;

  const els = {
    form: document.getElementById("task-form"),
    input: document.getElementById("task-input"),
    priority: document.getElementById("priority-select"),
    list: document.getElementById("task-list"),
    empty: document.getElementById("empty-state"),
    filterCount: document.getElementById("filter-count"),
    networkStatus: document.getElementById("network-status"),
    statTotal: document.getElementById("stat-total"),
    statPending: document.getElementById("stat-pending"),
    statDone: document.getElementById("stat-done"),
    statPercent: document.getElementById("stat-percent"),
    progressBar: document.getElementById("progress-bar"),
    progressText: document.getElementById("progress-text"),
    clearCompleted: document.getElementById("clear-completed"),
  };

  const PRIORITY_LABELS = { high: "Alta", medium: "Media", low: "Baja" };
  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[character]));

  const fmtDate = (timestamp) =>
    new Date(timestamp).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
    });

  function setStatus(message, state = "success") {
    els.networkStatus.textContent = message;
    els.networkStatus.className = `network-status is-${state}`;
  }

  function visibleTasks() {
    if (currentFilter === "pending") return tasks.filter((task) => !task.done);
    if (currentFilter === "completed") return tasks.filter((task) => task.done);
    return tasks;
  }

  function render() {
    const list = visibleTasks();
    els.list.innerHTML = "";
    for (const task of list) {
      els.list.appendChild(buildTaskElement(task));
    }
    els.empty.hidden = list.length !== 0;

    const total = tasks.length;
    const done = tasks.filter((task) => task.done).length;
    const pending = total - done;
    els.filterCount.textContent =
      `${total} tarea${total !== 1 ? "s" : ""} · ${pending} pendiente${pending !== 1 ? "s" : ""}`;
    els.statTotal.textContent = total;
    els.statPending.textContent = pending;
    els.statDone.textContent = done;
    const percentage = total > 0 ? Math.round((done / total) * 100) : 0;
    els.statPercent.textContent = `${percentage}%`;
    els.progressBar.value = percentage;
    els.progressText.textContent = `${done} / ${total}`;
  }

  function buildTaskElement(task) {
    const item = document.createElement("li");
    item.className = `task${task.done ? " done" : ""}`;
    item.dataset.id = task.id;
    item.draggable = true;
    item.innerHTML = `
      <button class="icon-btn drag-handle" draggable="true"
              aria-label="Arrastrar para reordenar: ${esc(task.text)}"
              title="Arrastrar para reordenar">⠿</button>
      <input type="checkbox" class="task-check" data-action="toggle"
             aria-label="Marcar como completada: ${esc(task.text)}"
             ${task.done ? "checked" : ""}>
      <div class="task-body">
        <div class="task-title">${esc(task.text)}</div>
        <div class="task-meta">
          <span class="badge ${task.priority}">Prioridad ${PRIORITY_LABELS[task.priority]}</span>
          <span>Creada: ${fmtDate(task.createdAt)}</span>
        </div>
      </div>
      <div class="task-actions">
        <button class="icon-btn edit" data-action="edit"
                aria-label="Editar tarea: ${esc(task.text)}" title="Editar">✏️</button>
        <button class="icon-btn delete" data-action="delete"
                aria-label="Eliminar tarea: ${esc(task.text)}" title="Eliminar">🗑️</button>
      </div>`;

    item.querySelector('[data-action="toggle"]').addEventListener("change", (event) =>
      toggleTask(task.id, event.currentTarget.checked),
    );
    item.querySelector('[data-action="delete"]').addEventListener("click", () =>
      deleteTask(item, task.id),
    );
    item.querySelector('[data-action="edit"]').addEventListener("click", () =>
      startInlineEdit(item, task),
    );
    attachDragEvents(item);
    return item;
  }

  async function addTask(text, priority) {
    setStatus("Creando tarea…", "loading");
    try {
      const task = await api.crear({ text, priority });
      tasks.unshift(task);
      render();
      setStatus("Tarea creada correctamente.");
      return true;
    } catch (error) {
      setStatus(error.message, "error");
      return false;
    }
  }

  async function toggleTask(id, done) {
    setStatus("Actualizando tarea…", "loading");
    try {
      const updatedTask = await api.actualizar(id, { done });
      tasks = tasks.map((task) => task.id === id ? updatedTask : task);
      render();
      setStatus("Estado de tarea actualizado.");
    } catch (error) {
      render();
      setStatus(error.message, "error");
    }
  }

  async function deleteTask(item, id) {
    setStatus("Eliminando tarea…", "loading");
    try {
      await api.eliminar(id);
      item.classList.add("removing");
      setTimeout(() => {
        tasks = tasks.filter((task) => task.id !== id);
        render();
      }, 200);
      setStatus("Tarea eliminada.");
    } catch (error) {
      setStatus(error.message, "error");
    }
  }

  function startInlineEdit(item, task) {
    const body = item.querySelector(".task-body");
    const input = document.createElement("input");
    input.type = "text";
    input.value = task.text;
    input.maxLength = 120;
    input.setAttribute("aria-label", "Editar texto de la tarea");
    input.style.width = "100%";
    body.replaceChildren(input);
    input.focus();
    input.select();
    let submitted = false;

    const commit = async () => {
      if (submitted) return;
      submitted = true;
      const text = input.value.trim();
      if (!text) {
        render();
        setStatus("El texto de la tarea no puede estar vacío.", "error");
        return;
      }
      setStatus("Guardando cambios…", "loading");
      try {
        const updatedTask = await api.actualizar(task.id, { text });
        tasks = tasks.map((current) => current.id === task.id ? updatedTask : current);
        render();
        setStatus("Tarea actualizada.");
      } catch (error) {
        render();
        setStatus(error.message, "error");
      }
    };

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        commit();
      }
      if (event.key === "Escape") {
        event.preventDefault();
        submitted = true;
        render();
      }
    });
    input.addEventListener("blur", commit);
  }

  async function clearCompleted() {
    setStatus("Eliminando tareas completadas…", "loading");
    try {
      await api.eliminarCompletadas();
      tasks = tasks.filter((task) => !task.done);
      render();
      setStatus("Tareas completadas eliminadas.");
    } catch (error) {
      setStatus(error.message, "error");
    }
  }

  function attachDragEvents(item) {
    item.addEventListener("dragstart", (event) => {
      dragId = item.dataset.id;
      item.classList.add("dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", dragId);
    });
    item.addEventListener("dragend", () => {
      item.classList.remove("dragging");
      document.querySelectorAll(".task.drag-over").forEach((element) =>
        element.classList.remove("drag-over"),
      );
    });
    item.addEventListener("dragover", (event) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      item.classList.add("drag-over");
    });
    item.addEventListener("dragleave", () => item.classList.remove("drag-over"));
    item.addEventListener("drop", async (event) => {
      event.preventDefault();
      item.classList.remove("drag-over");
      const targetId = item.dataset.id;
      if (!dragId || dragId === targetId) return;
      const reordered = [...tasks];
      const from = reordered.findIndex((task) => task.id === dragId);
      const to = reordered.findIndex((task) => task.id === targetId);
      if (from === -1 || to === -1) return;
      const [moved] = reordered.splice(from, 1);
      reordered.splice(to, 0, moved);
      setStatus("Guardando el orden…", "loading");
      try {
        tasks = await api.reordenar(reordered.map((task) => task.id));
        render();
        setStatus("Orden de tareas actualizado.");
      } catch (error) {
        render();
        setStatus(error.message, "error");
      } finally {
        dragId = null;
      }
    });
  }

  document.querySelectorAll(".filter-btn[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      currentFilter = button.dataset.filter;
      document.querySelectorAll(".filter-btn[data-filter]").forEach((filterButton) =>
        filterButton.setAttribute(
          "aria-pressed",
          String(filterButton === button),
        ),
      );
      render();
    });
  });

  els.form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = els.input.value.trim();
    if (!text) {
      els.input.focus();
      return;
    }
    if (await addTask(text, els.priority.value)) {
      els.form.reset();
      els.priority.value = "medium";
      els.input.focus();
    }
  });

  els.clearCompleted.addEventListener("click", clearCompleted);

  document.addEventListener("keydown", (event) => {
    const tag = document.activeElement.tagName;
    if (
      event.key === "/" &&
      document.activeElement !== els.input &&
      !/INPUT|SELECT|TEXTAREA/.test(tag)
    ) {
      event.preventDefault();
      els.input.focus();
    }
  });

  async function initialize() {
    els.list.setAttribute("aria-busy", "true");
    setStatus("Cargando tareas…", "loading");
    try {
      tasks = await api.obtenerTodas();
      render();
      setStatus("Tareas cargadas desde el servidor.");
    } catch (error) {
      setStatus(`No se pudieron cargar las tareas: ${error.message}`, "error");
    } finally {
      els.list.setAttribute("aria-busy", "false");
    }
  }

  initialize();
})();
