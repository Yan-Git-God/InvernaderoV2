const cropService = require("../services/crop.service");

const listar = async (req, res) => {
    res.json(await cropService.listar(req.usuario.id, req.query));
};

const obtener = async (req, res) => {
    res.json(await cropService.obtener(req.params.id, req.usuario.id));
};

const crear = async (req, res) => {
    res.status(201).json(await cropService.crear(req.usuario.id, req.body || {}));
};

const actualizar = async (req, res) => {
    res.json(await cropService.actualizar(req.params.id, req.usuario.id, req.body || {}));
};

const eliminar = async (req, res) => {
    await cropService.eliminar(req.params.id, req.usuario.id);
    res.json({ mensaje: "Cultivo eliminado" });
};

module.exports = { listar, obtener, crear, actualizar, eliminar };
