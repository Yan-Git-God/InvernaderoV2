const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/env");
const HttpError = require("../errors/http-error");
const asyncHandler = require("../utils/async-handler");
const userRepository = require("../repositories/user.repository");

const autenticar = asyncHandler(async (req, res, next) => {
    const cabecera = req.headers.authorization || "";
    const [tipo, token] = cabecera.split(" ");
    if (tipo !== "Bearer" || !token) {
        throw new HttpError(401, "Debes iniciar sesión");
    }

    let datos;
    try {
        datos = jwt.verify(token, JWT_SECRET);
    } catch (error) {
        throw new HttpError(401, "La sesión no es válida o expiró");
    }

    const usuario = await userRepository.buscarPorId(datos.sub);
    if (!usuario) {
        throw new HttpError(401, "La sesión no es válida o expiró");
    }

    req.usuario = { id: usuario.id, rol: usuario.rol };
    req.usuarioCompleto = usuario;
    next();
});

module.exports = autenticar;
