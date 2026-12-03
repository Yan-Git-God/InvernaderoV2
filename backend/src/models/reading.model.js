const mongoose = require("mongoose");

const readingSchema = new mongoose.Schema(
    {
        propietario: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        sensorNombre: {
            type: String,
            required: [true, "El nombre del sensor es obligatorio"],
            trim: true
        },
        fecha: {
            type: Date,
            required: [true, "La fecha de captación es obligatoria"]
        },
        valor: {
            type: Number,
            required: [true, "El valor captado es obligatorio"]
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

readingSchema.index({ sensorNombre: 1, fecha: 1 });

module.exports = mongoose.model("Reading", readingSchema);
