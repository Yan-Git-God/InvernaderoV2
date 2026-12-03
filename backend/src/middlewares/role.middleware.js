const HttpError = require("../errors/http-error");

function exigirRol(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.usuario.rol)) {
            return next(new HttpError(403, "No tienes permiso para realizar esta acción"));
        }
        next();
    };
}

module.exports = exigirRol;
