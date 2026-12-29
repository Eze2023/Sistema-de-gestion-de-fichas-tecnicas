import dotenv from "dotenv";
dotenv.config();
import express, { response } from "express";
import mysql from "mysql";
import fetch from "node-fetch";
import bodyParser from "body-parser";
import session from "express-session";
import cors from "cors";

const app = express();

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      maxAge: 1000 * 60 * 60 * 24, // 24 horas
      httpOnly: true,
    },
  })
);
app.use(express.json());
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("../frontend"));

// conexion con la base de datos
const database = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

database.connect((err) => {
  if (err) {
    console.error("Error al conectar a la base de datos:", err);
    return;
  }
  console.log("Conexión exitosa a la base de datos");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});

// inicio de sesion
app.post("/iniciarsesion", (req, res) => {
  const { input1, input2 } = req.body;

  if (!input1 || !input2) {
    return res.status(400).json({ error: "Faltan parámetros" });
  }

  const query = "SELECT * FROM usuarios WHERE nombre = ? AND contraseña = ?";
  database.query(query, [input1, input2], (err, results) => {
    if (err) {
      console.error("Error en la consulta:", err);
      return res.status(500).json({ error: "Error interno del servidor" });
    }

    if (results.length > 0) {
      req.session.user = {
        id: results[0].id,
        nombre: results[0].nombre,
        rol: results[0].rol,
      };
      res.json({ success: true, message: "Login exitoso", user: results[0] });
    } else {
      res
        .status(401)
        .json({ success: false, message: "Credenciales inválidas" });
    }
  });
});

//Lista de camiones
app.get("/camiones", (req, res) => {
  const query = "SELECT * FROM camiones";
  database.query(query, (err, results) => {
    if (err) {
      console.error("Error en la consulta:", err);
      return res.status(500).json({ error: "Error interno del servidor" });
    }
    res.json(results);
  });
});

// Ruta protegida
app.get("/admin", (req, res) => {
  if (req.session.user) {
    res.json({ rol: req.session.user.rol, perfil: req.session.user });
  } else {
    res.json({ rol: null });
  }
});

// Cargar camion a db(admin)
app.post("/crearfichas", (req, res) => {
  const { fecha, modelo, campos } = req.body;
  if (!fecha || !modelo || !campos) {
    return res.status(400).json({ ok: false, error: "Datos incompletos" });
  }
  const sql = `
  INSERT INTO fichastecnicas 
  (fecha, numerodeub, patente, año, numerodechasis, marca, modelodecamion, numerodemotor, frenos, embrague, trendelantero, servicio, inyeccion, chapaypintura, aireacondicionado, gomeria, extra) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`;

  const values = [
    fecha,
    modelo, // numerodeub
    campos[0] || null, // patente
    campos[1] || null, // año
    campos[2] || null, // numerodechasis
    campos[3] || null, // marca
    campos[4] || null, // modelodecamion
    campos[5] || null, // numerodemotor
    campos[6] || null, // frenos
    campos[7] || null, // embrague
    campos[8] || null, // trendelantero
    campos[9] || null, // servicio
    campos[10] || null, // inyeccion
    campos[11] || null, // chapaypintura
    campos[12] || null, // aireacondicionado
    campos[13] || null, // gomeria
    campos[14] || null, // extra
  ];

  database.query(sql, values, (err, results) => {
    if (err) {
      console.error("Error al insertar datos:", err);
      return res.status(500).json({ error: "Error interno del servidor" });
    }
    res.json({ ok: true, id: results.insertId });
  });
});

//actualizar camion (user)
app.get("/recibirdatos/:ub", (req, res) => {
  const modelo = req.params.ub;
  if (!modelo) {
    return res.status(400).json({ ok: false, error: "Datos incompletos" });
  }
  const sql = `
  SELECT * FROM fichastecnicas WHERE numerodeub = ? ORDER BY fecha DESC
`;

  database.query(sql, [modelo], (err, results) => {
    if (err) {
      console.error("Error al insertar datos:", err);
      return res.status(500).json({ error: "Error interno del servidor" });
    }
    res.json({ ok: true, data: results });
  });
});
