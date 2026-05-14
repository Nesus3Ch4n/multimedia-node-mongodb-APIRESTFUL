const express = require("express");
const router = express.Router();
const {
  obtenerTodos,
  obtenerPorId,
  crear,
  eliminar,
} = require("../controllers/interaccionController");

router.get("/", obtenerTodos);
router.get("/:id", obtenerPorId);
router.post("/", crear);
router.delete("/:id", eliminar);

module.exports = router;
