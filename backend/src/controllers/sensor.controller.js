const sensorService = require("../services/sensor.service");

const listar = async (req, res) => {
    res.json(await sensorService.listar(req.usuario.id));
};

const obtener = async (req, res) => {
    res.json(await sensorService.obtener(req.params.id, req.usuario.id));
};

const crear = async (req, res) => {
    res.status(201).json(await sensorService.crear(req.usuario.id, req.body || {}));
};

const actualizar = async (req, res) => {
    res.json(await sensorService.actualizar(req.params.id, req.usuario.id, req.body || {}));
};

const eliminar = async (req, res) => {
    await sensorService.eliminar(req.params.id, req.usuario.id);
    res.json({ mensaje: "Sensor eliminado junto con sus datos" });
};

module.exports = { listar, obtener, crear, actualizar, eliminar };
