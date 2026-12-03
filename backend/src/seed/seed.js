const bcrypt = require("bcryptjs");
const User = require("../models/user.model");
const Crop = require("../models/crop.model");
const Sensor = require("../models/sensor.model");
const Reading = require("../models/reading.model");

const DATOS = [
    {
        usuario: "admin",
        password: "admin123",
        nombre: "Administrador",
        rol: "admin",
        cultivos: [],
        sensores: []
    },
    {
        usuario: "juan",
        password: "juan123",
        nombre: "Juan Pérez",
        rol: "usuario",
        cultivos: [
            { nombre: "Tomate", tipo: "Alimentario", fecha: "2026-03-01", estacional: true },
            { nombre: "Rosa", tipo: "Flor", fecha: "2026-04-15", estacional: false },
            { nombre: "Albahaca", tipo: "Hierba", fecha: "2026-06-10", estacional: true }
        ],
        sensores: [
            {
                nombre: "Temperatura Sector A",
                descripcion: "Temperatura ambiente del sector A",
                unidad: "°C",
                valores: [18, 20, 22, 21, 23, 24, 22]
            },
            {
                nombre: "Humedad Sector A",
                descripcion: "Humedad relativa del sector A",
                unidad: "%",
                valores: [60, 62, 58, 65, 63, 61, 64]
            }
        ]
    },
    {
        usuario: "maria",
        password: "maria123",
        nombre: "María López",
        rol: "usuario",
        cultivos: [
            { nombre: "Lechuga", tipo: "Alimentario", fecha: "2026-05-20", estacional: true },
            { nombre: "Girasol", tipo: "Flor", fecha: "2026-06-01", estacional: false },
            { nombre: "Maíz", tipo: "Alimentario", fecha: "2026-02-10", estacional: true }
        ],
        sensores: [
            {
                nombre: "Humedad Sector B",
                descripcion: "Humedad del suelo del sector B",
                unidad: "%",
                valores: [55, 57, 54, 59, 61, 58, 60]
            },
            {
                nombre: "Riego Sector B",
                descripcion: "Agua usada en el riego del sector B",
                unidad: "m³",
                valores: [5, 6, 4, 7, 5, 6, 5]
            }
        ]
    },
    {
        usuario: "pedro",
        password: "pedro123",
        nombre: "Pedro Gómez",
        rol: "usuario",
        cultivos: [],
        sensores: []
    }
];

function fechaHaceDias(dias) {
    const fecha = new Date();
    fecha.setUTCHours(0, 0, 0, 0);
    fecha.setUTCDate(fecha.getUTCDate() - dias);
    return fecha;
}

function crearLecturas(propietario, sensorNombre, valores) {
    return valores.map((valor, indice) => ({
        propietario,
        sensorNombre,
        fecha: fechaHaceDias(valores.length - 1 - indice),
        valor
    }));
}

async function poblar() {
    for (const datos of DATOS) {
        const usuario = await User.create({
            usuario: datos.usuario,
            passwordHash: await bcrypt.hash(datos.password, 10),
            nombre: datos.nombre,
            rol: datos.rol
        });

        for (const cultivo of datos.cultivos) {
            await Crop.create({ ...cultivo, propietario: usuario._id });
        }

        for (const sensor of datos.sensores) {
            await Sensor.create({
                propietario: usuario._id,
                nombre: sensor.nombre,
                descripcion: sensor.descripcion,
                unidad: sensor.unidad
            });
            await Reading.insertMany(crearLecturas(usuario._id, sensor.nombre, sensor.valores));
        }
    }
}

async function reiniciar() {
    await Promise.all([User.deleteMany({}), Crop.deleteMany({}), Sensor.deleteMany({}), Reading.deleteMany({})]);
    await Promise.all([User.syncIndexes(), Sensor.syncIndexes()]);
    await poblar();
}

async function poblarSiVacio() {
    if ((await User.countDocuments()) === 0) {
        await poblar();
        console.log("base de datos poblada con los datos iniciales");
    }
}

module.exports = { poblar, reiniciar, poblarSiVacio };

if (require.main === module) {
    const mongoose = require("mongoose");
    const { conectarDb } = require("../config/db");

    conectarDb()
        .then(reiniciar)
        .then(() => {
            console.log("datos iniciales cargados");
            return mongoose.disconnect();
        })
        .catch((error) => {
            console.error("no se pudieron cargar los datos iniciales:", error.message);
            process.exit(1);
        });
}
