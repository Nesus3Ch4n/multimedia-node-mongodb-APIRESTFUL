const mongoose = require("mongoose");

const comentarioSchema = new mongoose.Schema(
  {
    texto: {
      type: String,
      required: [true, "El texto del comentario es obligatorio"],
      trim: true,
      minlength: [1, "El comentario no puede estar vacío"],
      maxlength: [500, "El comentario no puede exceder 500 caracteres"],
    },
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: [true, "El usuario es obligatorio"],
    },
    contenido: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Contenido",
      required: [true, "El contenido es obligatorio"],
    },
    respondeA: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comentario",
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Comentario", comentarioSchema);
