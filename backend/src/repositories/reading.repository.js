const mongoose = require("mongoose");
const Reading = require("../models/reading.model");

const listarPorSensor = (propietario, sensorNombre) =>
    Reading.find({ propietario, sensorNombre }).sort({ fecha: 1 });

const crear = (datos) => Reading.create(datos);

const renombrarSensor = (propietario, nombreAnterior, nombreNuevo) =>
    Reading.updateMany({ propietario, sensorNombre: nombreAnterior }, { sensorNombre: nombreNuevo });

const eliminarPorSensor = (propietario, sensorNombre) => Reading.deleteMany({ propietario, sensorNombre });

const eliminarPorPropietario = (propietario) => Reading.deleteMany({ propietario });

const contar = (filtro = {}) => Reading.countDocuments(filtro);

const metricasPorSensor = (propietario) =>
    Reading.aggregate([
        { $match: { propietario: new mongoose.Types.ObjectId(propietario) } },
        { $sort: { fecha: 1 } },
        {
            $group: {
                _id: "$sensorNombre",
                ultimo: { $last: "$valor" },
                promedio: { $avg: "$valor" },
                minimo: { $min: "$valor" },
                maximo: { $max: "$valor" }
            }
        }
    ]);

module.exports = {
    listarPorSensor,
    crear,
    renombrarSensor,
    eliminarPorSensor,
    eliminarPorPropietario,
    contar,
    metricasPorSensor
};
