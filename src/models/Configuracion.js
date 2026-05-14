const mongoose = require("mongoose");

const configuracionSchema = new mongoose.Schema(
  {
    clave: {
      type: String,
      required: [true, "La clave es obligatoria"],
      unique: true,
      trim: true,
    },
    valor: {
      type: mongoose.Schema.Types.Mixed,
      required: [true, "El valor es obligatorio"],
    },
    descripcion: {
      type: String,
      maxlength: [200, "La descripción no puede exceder 200 caracteres"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Configuracion", configuracionSchema);
