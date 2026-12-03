const mongoose = require("mongoose");
const { MONGODB_URI } = require("./env");

async function conectarDb() {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
    await Promise.all(Object.values(mongoose.models).map((modelo) => modelo.init()));
    console.log("conectado a MongoDB");
}

module.exports = { conectarDb };
