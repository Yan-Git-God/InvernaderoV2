const authService = require("../services/auth.service");

const login = async (req, res) => {
    res.json(await authService.iniciarSesion(req.body || {}));
};

const registro = async (req, res) => {
    res.status(201).json(await authService.registrar(req.body || {}));
};

const perfil = async (req, res) => {
    res.json({ usuario: req.usuarioCompleto.toJSON() });
};

module.exports = { login, registro, perfil };
