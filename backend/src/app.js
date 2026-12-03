const express = require("express");
const { FRONTEND_DIR } = require("./config/env");
const rutas = require("./routes");
const manejarErrores = require("./middlewares/error.middleware");

const app = express();

app.use(express.json({ limit: "100kb" }));

app.use("/api", rutas);
app.use("/api", (req, res) => {
    res.status(404).json({ mensaje: "Ruta no encontrada" });
});

app.use(express.static(FRONTEND_DIR));

app.use(manejarErrores);

module.exports = app;
