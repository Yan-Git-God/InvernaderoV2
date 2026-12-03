function texto(valor) {
    return typeof valor === "string" ? valor.trim() : "";
}

module.exports = texto;
