const express = require("express");
const { FRONTEND_DIR } = require("./config/env");
const rutas = require("./routes");

const app = express();

app.use(express.json());

app.use("/api", rutas);
app.use("/api", (req, res) => {
    res.status(404).json({ mensaje: "Ruta no encontrada" });
});

app.use(express.static(FRONTEND_DIR));

app.use((err, req, res, next) => {
    const estado = err.status || 500;
    if (estado >= 500) {
        console.error(err);
    }
    res.status(estado).json({
        mensaje: estado >= 500 ? "Error interno del servidor" : "Petición no válida"
    });
});

module.exports = app;
