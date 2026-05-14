const Configuracion = require("../models/Configuracion");

exports.obtenerTodos = async (req, res, next) => {
  try {
    const configs = await Configuracion.find();
    res.status(200).json({ success: true, data: configs });
  } catch (error) {
    next(error);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const config = await Configuracion.findById(req.params.id);
    if (!config) {
      res.status(404).json({ success: false, mensaje: "Configuración no encontrada" });
      return;
    }
    res.status(200).json({ success: true, data: config });
  } catch (error) {
    next(error);
  }
};

exports.crear = async (req, res, next) => {
  try {
    const config = await Configuracion.create(req.body);
    res.status(201).json({ success: true, data: config });
  } catch (error) {
    next(error);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const config = await Configuracion.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!config) {
      res.status(404).json({ success: false, mensaje: "Configuración no encontrada" });
      return;
    }
    res.status(200).json({ success: true, data: config });
  } catch (error) {
    next(error);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const config = await Configuracion.findByIdAndDelete(req.params.id);
    if (!config) {
      res.status(404).json({ success: false, mensaje: "Configuración no encontrada" });
      return;
    }
    res.status(200).json({ success: true, mensaje: "Configuración eliminada" });
  } catch (error) {
    next(error);
  }
};
