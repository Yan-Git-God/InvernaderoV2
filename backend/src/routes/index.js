const express = require("express");
const mongoose = require("mongoose");
const autenticar = require("../middlewares/auth.middleware");
const exigirRol = require("../middlewares/role.middleware");

const router = express.Router();

router.get("/health", (req, res) => {
    const conectada = mongoose.connection.readyState === 1;
    res.json({
        estado: "ok",
        baseDeDatos: conectada ? "conectada" : "desconectada"
    });
});

router.use("/auth", require("./auth.routes"));
router.use("/usuarios", autenticar, exigirRol("admin"), require("./user.routes"));
router.use("/invernaderos", autenticar, exigirRol("admin"), require("./greenhouse.routes"));
router.use("/cultivos", autenticar, exigirRol("usuario"), require("./crop.routes"));
router.use("/sensores", autenticar, exigirRol("usuario"), require("./sensor.routes"));
router.use("/lecturas", autenticar, exigirRol("usuario"), require("./reading.routes"));
router.use("/resumen", autenticar, require("./summary.routes"));

module.exports = router;
