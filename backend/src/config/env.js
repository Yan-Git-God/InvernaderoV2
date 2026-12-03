const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", "..", ".env") });

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES = process.env.JWT_EXPIRES || "8h";
const FRONTEND_DIR = process.env.FRONTEND_DIR || path.join(__dirname, "..", "..", "..", "proyecto");

if (!MONGODB_URI) {
    throw new Error("Falta MONGODB_URI en el archivo backend/.env");
}

if (!JWT_SECRET) {
    throw new Error("Falta JWT_SECRET en el archivo backend/.env");
}

module.exports = { PORT, MONGODB_URI, JWT_SECRET, JWT_EXPIRES, FRONTEND_DIR };
