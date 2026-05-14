const Contenido = require("../models/Contenido");

exports.obtenerTodos = async (req, res, next) => {
  try {
    const contenidos = await Contenido.find().populate("usuario", "nombre email");
    res.status(200).json({ success: true, data: contenidos });
  } catch (error) {
    next(error);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const contenido = await Contenido.findById(req.params.id).populate("usuario", "nombre email");
    if (!contenido) {
      res.status(404).json({ success: false, mensaje: "Contenido no encontrado" });
      return;
    }
    res.status(200).json({ success: true, data: contenido });
  } catch (error) {
    next(error);
  }
};

exports.crear = async (req, res, next) => {
  try {
    const contenido = await Contenido.create(req.body);
    res.status(201).json({ success: true, data: contenido });
  } catch (error) {
    next(error);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const contenido = await Contenido.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!contenido) {
      res.status(404).json({ success: false, mensaje: "Contenido no encontrado" });
      return;
    }
    res.status(200).json({ success: true, data: contenido });
  } catch (error) {
    next(error);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const contenido = await Contenido.findByIdAndDelete(req.params.id);
    if (!contenido) {
      res.status(404).json({ success: false, mensaje: "Contenido no encontrado" });
      return;
    }
    res.status(200).json({ success: true, mensaje: "Contenido eliminado" });
  } catch (error) {
    next(error);
  }
};
