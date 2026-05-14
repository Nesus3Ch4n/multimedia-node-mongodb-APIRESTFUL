const Interaccion = require("../models/Interaccion");

exports.obtenerTodos = async (req, res, next) => {
  try {
    const interacciones = await Interaccion.find()
      .populate("usuario", "nombre email")
      .populate("contenido", "titulo tipo");
    res.status(200).json({ success: true, data: interacciones });
  } catch (error) {
    next(error);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const interaccion = await Interaccion.findById(req.params.id)
      .populate("usuario", "nombre email")
      .populate("contenido", "titulo tipo");
    if (!interaccion) {
      res.status(404).json({ success: false, mensaje: "Interacción no encontrada" });
      return;
    }
    res.status(200).json({ success: true, data: interaccion });
  } catch (error) {
    next(error);
  }
};

exports.crear = async (req, res, next) => {
  try {
    const interaccion = await Interaccion.create(req.body);
    res.status(201).json({ success: true, data: interaccion });
  } catch (error) {
    next(error);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const interaccion = await Interaccion.findByIdAndDelete(req.params.id);
    if (!interaccion) {
      res.status(404).json({ success: false, mensaje: "Interacción no encontrada" });
      return;
    }
    res.status(200).json({ success: true, mensaje: "Interacción eliminada" });
  } catch (error) {
    next(error);
  }
};
