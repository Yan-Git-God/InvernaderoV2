const { TIPOS_CULTIVO } = require("../config/constantes");
const HttpError = require("../errors/http-error");
const texto = require("../utils/texto");
const validarId = require("../utils/validar-id");
const cropRepository = require("../repositories/crop.repository");

const CAMPOS_ORDEN = ["nombre", "tipo", "fecha", "estacional"];

function limpiar(datos) {
    return {
        nombre: texto(datos.nombre),
        tipo: texto(datos.tipo),
        fecha: texto(datos.fecha),
        estacional: datos.estacional === true || datos.estacional === "true"
    };
}

async function listar(propietario, consulta) {
    const tipo = texto(consulta.tipo);
    if (tipo !== "" && !TIPOS_CULTIVO.includes(tipo)) {
        throw new HttpError(400, "Tipo de cultivo no válido", { tipo: "Tipo de cultivo no válido" });
    }
    const orden = CAMPOS_ORDEN.includes(consulta.orden) ? consulta.orden : "fecha";
    let direccion = consulta.direccion;
    if (direccion !== "asc" && direccion !== "desc") {
        direccion = CAMPOS_ORDEN.includes(consulta.orden) ? "asc" : "desc";
    }
    return cropRepository.listar(propietario, { tipo, orden, direccion });
}

async function obtener(id, propietario) {
    validarId(id, "Cultivo no encontrado");
    const cultivo = await cropRepository.buscarPorId(id, propietario);
    if (!cultivo) {
        throw new HttpError(404, "Cultivo no encontrado");
    }
    return cultivo;
}

function crear(propietario, datos) {
    return cropRepository.crear({ ...limpiar(datos), propietario });
}

async function actualizar(id, propietario, datos) {
    const cultivo = await obtener(id, propietario);
    cultivo.set(limpiar(datos));
    return cropRepository.guardar(cultivo);
}

async function eliminar(id, propietario) {
    validarId(id, "Cultivo no encontrado");
    const eliminado = await cropRepository.eliminar(id, propietario);
    if (!eliminado) {
        throw new HttpError(404, "Cultivo no encontrado");
    }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
