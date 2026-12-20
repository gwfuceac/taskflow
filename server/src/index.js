require("./config/env");

const cors = require("cors");
const express = require("express");
const path = require("node:path");
const taskRoutes = require("./routes/task.routes");
const { port } = require("./config/env");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve(__dirname, "../public")));
app.use("/api/tasks", taskRoutes);

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }
  if (err.message === "NOT_FOUND") {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }
  if (err.message === "INVALID_ORDER" || err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "La solicitud no es válida" });
  }

  console.error(err);
  return res.status(500).json({ error: "Error interno del servidor" });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`TaskFlow API escuchando en http://localhost:${port}`);
  });
}

module.exports = app;
