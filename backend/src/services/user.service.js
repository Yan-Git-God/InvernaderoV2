const bcrypt = require("bcryptjs");
const HttpError = require("../errors/http-error");
const texto = require("../utils/texto");
const validarId = require("../utils/validar-id");
const userRepository = require("../repositories/user.repository");
const cropRepository = require("../repositories/crop.repository");
const sensorRepository = require("../repositories/sensor.repository");
const readingRepository = require("../repositories/reading.repository");

async function crearUsuario(datos, rol = "usuario") {
    const nombre = texto(datos.nombre);
    const usuario = texto(datos.usuario).toLowerCase();
    const password = typeof datos.password === "string" ? datos.password : "";
    const errores = {};

    if (nombre === "") {
        errores.nombre = "Ingresa el nombre completo.";
    } else if (nombre.length > 60) {
        errores.nombre = "El nombre puede tener hasta 60 caracteres.";
    }

    if (usuario === "") {
        errores.usuario = "Ingresa el nombre de usuario.";
    } else if (usuario.length < 3) {
        errores.usuario = "El usuario debe tener al menos 3 caracteres.";
    } else if (usuario.length > 20) {
        errores.usuario = "El usuario puede tener hasta 20 caracteres.";
    } else if (!/^[a-z0-9_]+$/.test(usuario)) {
        errores.usuario = "Usa solo letras, números o guion bajo.";
    } else if (await userRepository.buscarPorUsuario(usuario)) {
        errores.usuario = "Ese nombre de usuario ya existe.";
    }

    if (password === "") {
        errores.password = "Ingresa una contraseña.";
    } else if (password.length < 6) {
        errores.password = "La contraseña debe tener al menos 6 caracteres.";
    } else if (password.length > 30) {
        errores.password = "La contraseña puede tener hasta 30 caracteres.";
    }

    if (Object.keys(errores).length > 0) {
        throw new HttpError(400, "Datos no válidos", errores);
    }

    const passwordHash = await bcrypt.hash(password, 10);
    return userRepository.crear({ nombre, usuario, passwordHash, rol });
}

async function listarConTotales() {
    const usuarios = await userRepository.listarPorRol("usuario");
    const [cultivos, sensores] = await Promise.all([
        cropRepository.totalesPorPropietario(),
        sensorRepository.totalesPorPropietario()
    ]);
    return usuarios.map((usuario) => ({
        ...usuario.toJSON(),
        totalCultivos: cultivos[usuario.id] || 0,
        totalSensores: sensores[usuario.id] || 0
    }));
}

async function eliminar(id) {
    validarId(id, "Usuario no encontrado");
    const usuario = await userRepository.buscarPorId(id);
    if (!usuario) {
        throw new HttpError(404, "Usuario no encontrado");
    }
    if (usuario.rol === "admin") {
        throw new HttpError(403, "No se puede eliminar a un administrador");
    }
    await Promise.all([
        cropRepository.eliminarPorPropietario(id),
        sensorRepository.eliminarPorPropietario(id),
        readingRepository.eliminarPorPropietario(id)
    ]);
    await userRepository.eliminar(id);
}

module.exports = { crearUsuario, listarConTotales, eliminar };
