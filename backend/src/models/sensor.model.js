const mongoose = require("mongoose");

const sensorSchema = new mongoose.Schema(
    {
        propietario: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        nombre: {
            type: String,
            required: [true, "El nombre del sensor es obligatorio"],
            trim: true,
            maxlength: [50, "El nombre puede tener hasta 50 caracteres"]
        },
        descripcion: {
            type: String,
            required: [true, "La descripción es obligatoria"],
            trim: true,
            maxlength: [100, "La descripción puede tener hasta 100 caracteres"]
        },
        unidad: {
            type: String,
            required: [true, "La unidad es obligatoria"],
            trim: true,
            maxlength: [20, "La unidad puede tener hasta 20 caracteres"]
        }
    },
    {
        timestamps: true,
        toJSON: {
            transform: (doc, ret) => {
                ret.id = ret._id.toString();
                ret.propietario = ret.propietario.toString();
                delete ret._id;
                delete ret.__v;
                return ret;
            }
        }
    }
);

sensorSchema.index({ nombre: 1 }, { unique: true, collation: { locale: "es", strength: 2 } });

module.exports = mongoose.model("Sensor", sensorSchema);
