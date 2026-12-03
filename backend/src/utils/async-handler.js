module.exports = (funcion) => (req, res, next) => {
    Promise.resolve(funcion(req, res, next)).catch(next);
};
