(() => {
  "use strict";

  const isLocalFrontend = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const baseUrl = window.TASKFLOW_API_URL ||
    (isLocalFrontend
      ? "http://localhost:3000/api/tasks"
      : `${window.location.origin}/api/tasks`);

  async function request(path = "", options = {}) {
    const response = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });

    if (!response.ok) {
      let payload = {};
      try {
        payload = await response.json();
      } catch {
        // A non-JSON response still surfaces its HTTP status to the UI.
      }
      throw new Error(payload.error || `Error HTTP ${response.status}`);
    }

    return response.status === 204 ? null : response.json();
  }

  window.TaskFlowApi = {
    obtenerTodas: () => request(),
    crear: (data) => request("", { method: "POST", body: JSON.stringify(data) }),
    actualizar: (id, changes) =>
      request(`/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(changes),
      }),
    eliminar: (id) =>
      request(`/${encodeURIComponent(id)}`, { method: "DELETE" }),
    eliminarCompletadas: () => request("/completed", { method: "DELETE" }),
    reordenar: (ids) =>
      request("/order", { method: "PUT", body: JSON.stringify({ ids }) }),
  };
})();
