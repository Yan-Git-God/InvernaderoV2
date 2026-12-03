const summaryService = require("../services/summary.service");

const usuario = async (req, res) => {
    res.json(await summaryService.resumenUsuario(req.usuario.id));
};

const admin = async (req, res) => {
    res.json(await summaryService.resumenAdmin());
};

module.exports = { usuario, admin };
