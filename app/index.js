const express = require("express");
const mysql = require("mysql2/promise");

const app = express();

const pool = mysql.createPool({
  host: "db",
  user: "appuser",
  password: "apppass",
  database: "appdb"
});

app.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT NOW() AS fecha");
  res.json({
    mensaje: "App Node.js + MariaDB funcionando",
    fecha: rows[0].fecha
  });
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});
