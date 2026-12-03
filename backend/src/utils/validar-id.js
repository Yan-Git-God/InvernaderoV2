const mongoose = require("mongoose");
const HttpError = require("../errors/http-error");

function validarId(id, mensaje = "No encontrado") {
    if (!mongoose.isValidObjectId(id)) {
        throw new HttpError(404, mensaje);
    }
}

module.exports = validarId;
