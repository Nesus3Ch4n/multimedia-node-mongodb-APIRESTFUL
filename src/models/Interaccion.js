const mongoose = require("mongoose");

const interaccionSchema = new mongoose.Schema(
  {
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
    tipo: {
      type: String,
      required: true,
      enum: ["like", "dislike", "compartir", "guardar", "reproducir"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Interaccion", interaccionSchema);
