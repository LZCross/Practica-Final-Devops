const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Hola Mundo desde Practica Final DevOps" });
});

module.exports = app;
