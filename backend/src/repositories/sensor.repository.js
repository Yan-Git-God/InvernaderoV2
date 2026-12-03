const Sensor = require("../models/sensor.model");

const listar = (propietario) => Sensor.find({ propietario }).sort({ nombre: 1 }).collation({ locale: "es" });

const listarPorPropietarios = (ids) => Sensor.find({ propietario: { $in: ids } }).sort({ nombre: 1 }).collation({ locale: "es" });

const buscarPorId = (id, propietario) => Sensor.findOne({ _id: id, propietario });

const buscarPorNombre = (nombre) =>
    Sensor.findOne({ nombre: String(nombre).trim() }).collation({ locale: "es", strength: 2 });

const crear = (datos) => Sensor.create(datos);

const guardar = (sensor) => sensor.save();

const eliminar = (id, propietario) => Sensor.findOneAndDelete({ _id: id, propietario });

const eliminarPorPropietario = (propietario) => Sensor.deleteMany({ propietario });

const contar = (filtro = {}) => Sensor.countDocuments(filtro);

async function totalesPorPropietario() {
    const filas = await Sensor.aggregate([{ $group: { _id: "$propietario", total: { $sum: 1 } } }]);
    return Object.fromEntries(filas.map((fila) => [fila._id.toString(), fila.total]));
}

module.exports = {
    listar,
    listarPorPropietarios,
    buscarPorId,
    buscarPorNombre,
    crear,
    guardar,
    eliminar,
    eliminarPorPropietario,
    contar,
    totalesPorPropietario
};
