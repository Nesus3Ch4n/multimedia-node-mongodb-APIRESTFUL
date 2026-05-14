require("dotenv").config();
const express = require("express");
const cors = require("cors");
const conectarDB = require("./src/config/db");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();

conectarDB();

app.use(cors());
app.use(express.json());

app.use("/api/usuarios", require("./src/routes/usuarios"));
app.use("/api/contenidos", require("./src/routes/contenidos"));
app.use("/api/colecciones", require("./src/routes/colecciones"));
app.use("/api/interacciones", require("./src/routes/interacciones"));
app.use("/api/comentarios", require("./src/routes/comentarios"));
app.use("/api/configuraciones", require("./src/routes/configuraciones"));

app.get("/", (req, res) => {
  res.json({ mensaje: "API Multimedia funcionando" });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
