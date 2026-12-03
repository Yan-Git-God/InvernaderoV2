const HttpError = require("../errors/http-error");

function manejarErrores(err, req, res, next) {
    if (err instanceof HttpError) {
        return res.status(err.estado).json({ mensaje: err.message, errores: err.errores });
    }

    if (err.name === "ValidationError") {
        const errores = {};
        Object.keys(err.errors).forEach((campo) => {
            const detalle = err.errors[campo];
            errores[campo] = detalle.name === "CastError" ? "Valor no válido" : detalle.message;
        });
        return res.status(400).json({ mensaje: "Datos no válidos", errores });
    }

    if (err.name === "CastError") {
        return res.status(400).json({ mensaje: "Dato no válido" });
    }

    if (err.code === 11000) {
        return res.status(409).json({ mensaje: "Ya existe un registro con esos datos" });
    }

    if (err.type === "entity.parse.failed" || err.type === "entity.too.large") {
        return res.status(400).json({ mensaje: "Petición no válida" });
    }

    console.error(err);
    res.status(500).json({ mensaje: "Error interno del servidor" });
}

module.exports = manejarErrores;
