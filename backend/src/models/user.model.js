const mongoose = require("mongoose");
const { ROLES } = require("../config/constantes");

const userSchema = new mongoose.Schema(
    {
        usuario: {
            type: String,
            required: [true, "El nombre de usuario es obligatorio"],
            unique: true,
            lowercase: true,
            trim: true,
            minlength: [3, "El usuario debe tener al menos 3 caracteres"],
            maxlength: [20, "El usuario puede tener hasta 20 caracteres"],
            match: [/^[a-z0-9_]+$/, "El usuario solo puede tener letras, números o guion bajo"]
        },
        passwordHash: {
            type: String,
            required: [true, "La contraseña es obligatoria"]
        },
        nombre: {
            type: String,
            required: [true, "El nombre es obligatorio"],
            trim: true,
            maxlength: [60, "El nombre puede tener hasta 60 caracteres"]
        },
        rol: {
            type: String,
            enum: { values: ROLES, message: "Rol no válido" },
            default: "usuario"
        }
    },
    {
        timestamps: true,
        toJSON: {
            transform: (doc, ret) => {
                ret.id = ret._id.toString();
                delete ret._id;
                delete ret.__v;
                delete ret.passwordHash;
                return ret;
            }
        }
    }
);

module.exports = mongoose.model("User", userSchema);
