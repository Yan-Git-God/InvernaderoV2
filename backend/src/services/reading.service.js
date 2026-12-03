const HttpError = require("../errors/http-error");
const texto = require("../utils/texto");
const sensorRepository = require("../repositories/sensor.repository");
const readingRepository = require("../repositories/reading.repository");

async function obtenerSensorPropio(propietario, nombre) {
    const sensor = await sensorRepository.buscarPorNombre(nombre);
    if (!sensor || sensor.propietario.toString() !== propietario) {
        throw new HttpError(404, "Sensor no encontrado");
    }
    return sensor;
}

async function listar(propietario, sensorNombre) {
    if (texto(sensorNombre) === "") {
        throw new HttpError(400, "Indica el sensor", { sensor: "Indica el sensor." });
    }
    const sensor = await obtenerSensorPropio(propietario, texto(sensorNombre));
    return readingRepository.listarPorSensor(propietario, sensor.nombre);
}

async function crear(propietario, datos) {
    const sensor = await obtenerSensorPropio(propietario, texto(datos.sensorNombre));
    const errores = {};

    const crudo = datos.valor;
    const valor = crudo === "" || crudo === null || crudo === undefined ? NaN : Number(crudo);
    if (Number.isNaN(valor)) {
        errores.valor = "Ingresa un valor numérico.";
    }
    if (texto(datos.fecha) === "") {
        errores.fecha = "Selecciona la fecha de captación.";
    }
    if (Object.keys(errores).length > 0) {
        throw new HttpError(400, "Datos no válidos", errores);
    }

    return readingRepository.crear({
        propietario,
        sensorNombre: sensor.nombre,
        fecha: texto(datos.fecha),
        valor
    });
}

module.exports = { listar, crear };
