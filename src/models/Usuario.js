const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true,
      minlength: [3, "El nombre debe tener al menos 3 caracteres"],
      maxlength: [80, "El nombre no puede exceder 80 caracteres"],
    },
    email: {
      type: String,
      required: [true, "El email es obligatorio"],
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Email no válido"],
    },
    rol: {
      type: String,
      enum: ["admin", "editor", "usuario"],
      default: "usuario",
    },
    preferencias: {
      idioma: { type: String, default: "es" },
      tamanoLetra: { type: String, default: "medio", enum: ["pequeño", "medio", "grande"] },
      modoInterfaz: { type: String, default: "claro", enum: ["claro", "oscuro"] },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Usuario", usuarioSchema);
