const HttpError = require("../errors/http-error");
const texto = require("../utils/texto");
const validarId = require("../utils/validar-id");
const sensorRepository = require("../repositories/sensor.repository");
const readingRepository = require("../repositories/reading.repository");

const ERROR_NOMBRE_REPETIDO = "Ya existe un sensor con ese nombre.";

function limpiar(datos) {
    return {
        nombre: texto(datos.nombre),
        descripcion: texto(datos.descripcion),
        unidad: texto(datos.unidad)
    };
}

async function validarNombreLibre(nombre, idActual) {
    if (nombre === "") {
        return;
    }
    const existente = await sensorRepository.buscarPorNombre(nombre);
    if (existente && existente.id !== idActual) {
        throw new HttpError(409, ERROR_NOMBRE_REPETIDO, { nombre: ERROR_NOMBRE_REPETIDO });
    }
}

const listar = (propietario) => sensorRepository.listar(propietario);

async function obtener(id, propietario) {
    validarId(id, "Sensor no encontrado");
    const sensor = await sensorRepository.buscarPorId(id, propietario);
    if (!sensor) {
        throw new HttpError(404, "Sensor no encontrado");
    }
    return sensor;
}

async function crear(propietario, datos) {
    const campos = limpiar(datos);
    await validarNombreLibre(campos.nombre, null);
    return sensorRepository.crear({ ...campos, propietario });
}

async function actualizar(id, propietario, datos) {
    const sensor = await obtener(id, propietario);
    const nombreAnterior = sensor.nombre;
    const campos = limpiar(datos);

    await validarNombreLibre(campos.nombre, sensor.id);
    sensor.set(campos);
    await sensor.validate();

    if (campos.nombre !== nombreAnterior) {
        await readingRepository.renombrarSensor(propietario, nombreAnterior, campos.nombre);
    }
    return sensorRepository.guardar(sensor);
}

async function eliminar(id, propietario) {
    const sensor = await obtener(id, propietario);
    await sensorRepository.eliminar(id, propietario);
    await readingRepository.eliminarPorSensor(propietario, sensor.nombre);
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
