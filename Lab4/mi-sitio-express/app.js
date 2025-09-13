const express = require("express");
const app = express();
const path = require("path");

// Configurar el motor de vistas
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); //Segundo parametro nombre de carpeta

// Servir archivos estáticos desde "public"
app.use(express.static(path.join(__dirname, "public")));

// Middleware para procesar formularios
app.use(express.urlencoded({ extended: true }));

// Importar rutas
const mainRoutes = require("./routes/mainRoutes"); //modularizar rutas con una logica en un archivo aparte (buenas practicas)
app.use("/", mainRoutes);

// Middleware 404
app.use((req, res) => {
  res.status(404).render("404", { url: req.originalUrl });
});

// Iniciar el servidor
const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
