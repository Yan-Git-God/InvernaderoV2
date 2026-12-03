const userRepository = require("../repositories/user.repository");
const cropRepository = require("../repositories/crop.repository");
const sensorRepository = require("../repositories/sensor.repository");
const readingRepository = require("../repositories/reading.repository");

const redondear = (numero) => Math.round(numero * 10) / 10;

async function resumenUsuario(propietario) {
    const [sensores, metricas, totalCultivos, totalLecturas] = await Promise.all([
        sensorRepository.listar(propietario),
        readingRepository.metricasPorSensor(propietario),
        cropRepository.contar({ propietario }),
        readingRepository.contar({ propietario })
    ]);

    const porSensor = new Map(metricas.map((metrica) => [metrica._id, metrica]));

    return {
        totalCultivos,
        totalSensores: sensores.length,
        totalLecturas,
        metricas: sensores.map((sensor) => {
            const metrica = porSensor.get(sensor.nombre);
            return {
                sensor: sensor.nombre,
                unidad: sensor.unidad,
                ultimo: metrica ? metrica.ultimo : null,
                promedio: metrica ? redondear(metrica.promedio) : null,
                minimo: metrica ? metrica.minimo : null,
                maximo: metrica ? metrica.maximo : null
            };
        })
    };
}

async function resumenAdmin() {
    const [usuarios, cultivos, sensores, lecturas] = await Promise.all([
        userRepository.contarPorRol("usuario"),
        cropRepository.contar(),
        sensorRepository.contar(),
        readingRepository.contar()
    ]);
    return { usuarios, invernaderos: usuarios, cultivos, sensores, lecturas };
}

module.exports = { resumenUsuario, resumenAdmin };
