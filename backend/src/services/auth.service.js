const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPIRES } = require("../config/env");
const HttpError = require("../errors/http-error");
const texto = require("../utils/texto");
const userRepository = require("../repositories/user.repository");
const userService = require("./user.service");

function respuestaSesion(usuario) {
    const token = jwt.sign({ rol: usuario.rol }, JWT_SECRET, {
        subject: usuario.id,
        expiresIn: JWT_EXPIRES
    });
    return { token, usuario: usuario.toJSON() };
}

async function iniciarSesion(datos) {
    const usuario = texto(datos.usuario);
    const password = typeof datos.password === "string" ? datos.password : "";
    const errores = {};

    if (usuario === "") {
        errores.usuario = "Ingresa tu usuario.";
    }
    if (password === "") {
        errores.password = "Ingresa tu contraseña.";
    }
    if (Object.keys(errores).length > 0) {
        throw new HttpError(400, "Datos no válidos", errores);
    }

    const encontrado = await userRepository.buscarPorUsuario(usuario);
    const valido = encontrado && (await bcrypt.compare(password, encontrado.passwordHash));
    if (!valido) {
        throw new HttpError(401, "Usuario o contraseña incorrectos.");
    }
    return respuestaSesion(encontrado);
}

async function registrar(datos) {
    const nuevo = await userService.crearUsuario(datos, "usuario");
    return respuestaSesion(nuevo);
}

module.exports = { iniciarSesion, registrar };
