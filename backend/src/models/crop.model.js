const mongoose = require("mongoose");
const { TIPOS_CULTIVO } = require("../config/constantes");

const cropSchema = new mongoose.Schema(
    {
        propietario: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        nombre: {
            type: String,
            required: [true, "El nombre del cultivo es obligatorio"],
            trim: true,
            maxlength: [50, "El nombre puede tener hasta 50 caracteres"]
        },
        tipo: {
            type: String,
            required: [true, "El tipo de cultivo es obligatorio"],
            enum: { values: TIPOS_CULTIVO, message: "Tipo de cultivo no válido" }
        },
        fecha: {
            type: Date,
            required: [true, "La fecha de cultivo es obligatoria"]
        },
        estacional: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true,
        toJSON: {
            transform: (doc, ret) => {
                ret.id = ret._id.toString();
                ret.propietario = ret.propietario.toString();
                ret.fecha = ret.fecha.toISOString().slice(0, 10);
                delete ret._id;
                delete ret.__v;
                return ret;
            }
        }
    }
);

module.exports = mongoose.model("Crop", cropSchema);
