const readingService = require("../services/reading.service");

const listar = async (req, res) => {
    res.json(await readingService.listar(req.usuario.id, req.query.sensor));
};

const crear = async (req, res) => {
    res.status(201).json(await readingService.crear(req.usuario.id, req.body || {}));
};

module.exports = { listar, crear };
