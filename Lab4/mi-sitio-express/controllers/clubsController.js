// "Base de datos" en memoria para juegos
const clubs = [];

const list = (req, res) => {
  res.render("clubs", { title: "Clubs de fútbol", clubs });
};

const save = (req, res) => {
  const { nombre, pais, liga, fundacion, titulos } = req.body;
  clubs.push({ nombre, pais, liga, fundacion, titulos });
  res.redirect("/clubs");
};

module.exports = { list, save };
