const express = require("express");
const cors = require("cors"); // <-- Importar CORS

const app = express();

// Middlewares
app.use(cors({ origin: "http://localhost:4200" })); // <-- Habilitar llamadas desde Angular
app.use(express.json());

// Rutas
app.use("/api/empleados", require("./routes/empleados.routes"));

module.exports = app;
