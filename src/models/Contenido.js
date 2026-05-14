const mongoose = require("mongoose");

const contenidoSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, "El título es obligatorio"],
      trim: true,
      minlength: [2, "El título debe tener al menos 2 caracteres"],
      maxlength: [120, "El título no puede exceder 120 caracteres"],
    },
    tipo: {
      type: String,
      required: true,
      enum: ["video", "audio", "imagen", "texto", "animacion"],
    },
    etiqueta: [{ type: String, trim: true }],
    formato: {
      type: String,
      required: [true, "El formato es obligatorio"],
    },
    tamanio: {
      type: Number,
      min: [0, "El tamaño no puede ser negativo"],
    },
    url: {
      type: String,
      match: [/^https?:\/\/.+/, "URL no válida"],
    },
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: [true, "El usuario subidor es obligatorio"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contenido", contenidoSchema);
