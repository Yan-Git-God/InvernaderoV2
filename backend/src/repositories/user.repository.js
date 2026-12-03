const User = require("../models/user.model");

const buscarPorId = (id) => User.findById(id);

const buscarPorUsuario = (usuario) => User.findOne({ usuario: String(usuario).trim().toLowerCase() });

const crear = (datos) => User.create(datos);

const listarPorRol = (rol) => User.find({ rol }).sort({ nombre: 1 }).collation({ locale: "es" });

const eliminar = (id) => User.findByIdAndDelete(id);

const contarPorRol = (rol) => User.countDocuments({ rol });

const contar = () => User.countDocuments();

module.exports = { buscarPorId, buscarPorUsuario, crear, listarPorRol, eliminar, contarPorRol, contar };
