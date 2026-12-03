const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

router.get("/health", (req, res) => {
    const conectada = mongoose.connection.readyState === 1;
    res.json({
        estado: "ok",
        baseDeDatos: conectada ? "conectada" : "desconectada"
    });
});

module.exports = router;
