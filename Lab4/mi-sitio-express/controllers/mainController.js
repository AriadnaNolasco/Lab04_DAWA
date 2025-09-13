// "Base de datos" en memoria para mensajes
const messages = [];

const home =  (req, res) => {
    res.render("home", { title: "Inicio" });
  };
//req: cualquier peticion | title: 
const about = (req, res) => {
    res.render("about", { title: "Acerca de" });
  };

const contact = (req, res) => {
  res.render("contact", { title: "Contacto" });
};

const saveContact = (req, res) => {
  const { nombre, email, mensaje } = req.body;

  // Guardar en memoria
  messages.push({ nombre, email, mensaje });

  // Redirigir a admin
  res.redirect("/admin");
};

const admin = (req, res) => {
  res.render("admin", { title: "Administración", messages });
};

const mainController = {
  home, about, contact, saveContact, admin
};

module.exports = mainController;
//palabra clave: module
//callback: definicion de funciones y metodos