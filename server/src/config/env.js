const path = require("node:path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

if (!process.env.PORT) {
  throw new Error("El puerto no está definido");
}

const port = Number(process.env.PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("El puerto definido no es válido");
}

module.exports = { port };
