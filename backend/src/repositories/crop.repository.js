const Crop = require("../models/crop.model");

function listar(propietario, { tipo, orden, direccion }) {
    const filtro = { propietario };
    if (tipo) {
        filtro.tipo = tipo;
    }
    const sentido = direccion === "asc" ? 1 : -1;
    return Crop.find(filtro).sort({ [orden]: sentido, _id: 1 }).collation({ locale: "es" });
}

const listarPorPropietarios = (ids) => Crop.find({ propietario: { $in: ids } }).sort({ fecha: -1 });

const buscarPorId = (id, propietario) => Crop.findOne({ _id: id, propietario });

const crear = (datos) => Crop.create(datos);

const guardar = (cultivo) => cultivo.save();

const eliminar = (id, propietario) => Crop.findOneAndDelete({ _id: id, propietario });

const eliminarPorPropietario = (propietario) => Crop.deleteMany({ propietario });

const contar = (filtro = {}) => Crop.countDocuments(filtro);

async function totalesPorPropietario() {
    const filas = await Crop.aggregate([{ $group: { _id: "$propietario", total: { $sum: 1 } } }]);
    return Object.fromEntries(filas.map((fila) => [fila._id.toString(), fila.total]));
}

module.exports = {
    listar,
    listarPorPropietarios,
    buscarPorId,
    crear,
    guardar,
    eliminar,
    eliminarPorPropietario,
    contar,
    totalesPorPropietario
};
