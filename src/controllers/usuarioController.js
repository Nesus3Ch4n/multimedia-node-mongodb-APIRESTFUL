const Usuario = require("../models/Usuario");

exports.obtenerTodos = async (req, res, next) => {
  try {
    const usuarios = await Usuario.find();
    res.status(200).json({ success: true, data: usuarios });
  } catch (error) {
    next(error);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const usuario = await Usuario.findById(req.params.id);
    if (!usuario) {
      res.status(404).json({ success: false, mensaje: "Usuario no encontrado" });
      return;
    }
    res.status(200).json({ success: true, data: usuario });
  } catch (error) {
    next(error);
  }
};

exports.crear = async (req, res, next) => {
  try {
    const usuario = await Usuario.create(req.body);
    res.status(201).json({ success: true, data: usuario });
  } catch (error) {
    next(error);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!usuario) {
      res.status(404).json({ success: false, mensaje: "Usuario no encontrado" });
      return;
    }
    res.status(200).json({ success: true, data: usuario });
  } catch (error) {
    next(error);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const usuario = await Usuario.findByIdAndDelete(req.params.id);
    if (!usuario) {
      res.status(404).json({ success: false, mensaje: "Usuario no encontrado" });
      return;
    }
    res.status(200).json({ success: true, mensaje: "Usuario eliminado" });
  } catch (error) {
    next(error);
  }
};
