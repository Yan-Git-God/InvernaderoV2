const HttpError = require("../errors/http-error");
const texto = require("../utils/texto");
const validarId = require("../utils/validar-id");
const userRepository = require("../repositories/user.repository");
const cropRepository = require("../repositories/crop.repository");
const sensorRepository = require("../repositories/sensor.repository");

async function listar(usuarioId) {
    let usuarios = await userRepository.listarPorRol("usuario");

    const filtro = texto(usuarioId);
    if (filtro !== "") {
        validarId(filtro, "Usuario no encontrado");
        usuarios = usuarios.filter((usuario) => usuario.id === filtro);
        if (usuarios.length === 0) {
            throw new HttpError(404, "Usuario no encontrado");
        }
    }

    const ids = usuarios.map((usuario) => usuario.id);
    const [cultivos, sensores] = await Promise.all([
        cropRepository.listarPorPropietarios(ids),
        sensorRepository.listarPorPropietarios(ids)
    ]);

    return usuarios.map((usuario) => ({
        usuario: usuario.toJSON(),
        cultivos: cultivos.filter((cultivo) => cultivo.propietario.toString() === usuario.id),
        sensores: sensores.filter((sensor) => sensor.propietario.toString() === usuario.id)
    }));
}

module.exports = { listar };
