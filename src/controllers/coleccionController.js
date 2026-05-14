const Coleccion = require("../models/Coleccion");

exports.obtenerTodos = async (req, res, next) => {
  try {
    const colecciones = await Coleccion.find()
      .populate("usuario", "nombre email")
      .populate("contenidos", "titulo tipo formato");
    res.status(200).json({ success: true, data: colecciones });
  } catch (error) {
    next(error);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const coleccion = await Coleccion.findById(req.params.id)
      .populate("usuario", "nombre email")
      .populate("contenidos");
    if (!coleccion) {
      res.status(404).json({ success: false, mensaje: "Colección no encontrada" });
      return;
    }
    res.status(200).json({ success: true, data: coleccion });
  } catch (error) {
    next(error);
  }
};

exports.crear = async (req, res, next) => {
  try {
    const coleccion = await Coleccion.create(req.body);
    res.status(201).json({ success: true, data: coleccion });
  } catch (error) {
    next(error);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const coleccion = await Coleccion.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!coleccion) {
      res.status(404).json({ success: false, mensaje: "Colección no encontrada" });
      return;
    }
    res.status(200).json({ success: true, data: coleccion });
  } catch (error) {
    next(error);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const coleccion = await Coleccion.findByIdAndDelete(req.params.id);
    if (!coleccion) {
      res.status(404).json({ success: false, mensaje: "Colección no encontrada" });
      return;
    }
    res.status(200).json({ success: true, mensaje: "Colección eliminada" });
  } catch (error) {
    next(error);
  }
};
