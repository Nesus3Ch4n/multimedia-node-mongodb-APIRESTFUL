const Comentario = require("../models/Comentario");

exports.obtenerTodos = async (req, res, next) => {
  try {
    const comentarios = await Comentario.find()
      .populate("usuario", "nombre email")
      .populate("contenido", "titulo")
      .populate("respondeA");
    res.status(200).json({ success: true, data: comentarios });
  } catch (error) {
    next(error);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const comentario = await Comentario.findById(req.params.id)
      .populate("usuario", "nombre email")
      .populate("contenido", "titulo")
      .populate("respondeA");
    if (!comentario) {
      res.status(404).json({ success: false, mensaje: "Comentario no encontrado" });
      return;
    }
    res.status(200).json({ success: true, data: comentario });
  } catch (error) {
    next(error);
  }
};

exports.crear = async (req, res, next) => {
  try {
    const comentario = await Comentario.create(req.body);
    res.status(201).json({ success: true, data: comentario });
  } catch (error) {
    next(error);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const comentario = await Comentario.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!comentario) {
      res.status(404).json({ success: false, mensaje: "Comentario no encontrado" });
      return;
    }
    res.status(200).json({ success: true, data: comentario });
  } catch (error) {
    next(error);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const comentario = await Comentario.findByIdAndDelete(req.params.id);
    if (!comentario) {
      res.status(404).json({ success: false, mensaje: "Comentario no encontrado" });
      return;
    }
    res.status(200).json({ success: true, mensaje: "Comentario eliminado" });
  } catch (error) {
    next(error);
  }
};
