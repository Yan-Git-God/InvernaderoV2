const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", "..", ".env") });

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const FRONTEND_DIR = process.env.FRONTEND_DIR || path.join(__dirname, "..", "..", "..", "proyecto");

if (!MONGODB_URI) {
    throw new Error("Falta MONGODB_URI en el archivo backend/.env");
}

module.exports = { PORT, MONGODB_URI, FRONTEND_DIR };
