const greenhouseService = require("../services/greenhouse.service");

const listar = async (req, res) => {
    res.json(await greenhouseService.listar(req.query.usuario));
};

module.exports = { listar };
