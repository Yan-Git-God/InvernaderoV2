const userService = require("../services/user.service");

const listar = async (req, res) => {
    res.json(await userService.listarConTotales());
};

const crear = async (req, res) => {
    const usuario = await userService.crearUsuario(req.body || {}, "usuario");
    res.status(201).json(usuario);
};

const eliminar = async (req, res) => {
    await userService.eliminar(req.params.id);
    res.json({ mensaje: "Usuario eliminado junto con todos sus registros" });
};

module.exports = { listar, crear, eliminar };
