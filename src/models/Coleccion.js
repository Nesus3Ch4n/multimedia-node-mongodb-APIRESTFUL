const mongoose = require("mongoose");

const coleccionSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, "El título de la colección es obligatorio"],
      trim: true,
      minlength: [2, "El título debe tener al menos 2 caracteres"],
      maxlength: [100, "El título no puede exceder 100 caracteres"],
    },
    descripcion: {
      type: String,
      maxlength: [300, "La descripción no puede exceder 300 caracteres"],
    },
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: [true, "El usuario propietario es obligatorio"],
    },
    contenidos: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Contenido",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Coleccion", coleccionSchema);
