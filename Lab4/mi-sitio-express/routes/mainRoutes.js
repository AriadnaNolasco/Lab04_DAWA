const express = require("express");
const router = express.Router(); //modular
const mainController = require("../controllers/mainController");

const clubsController = require("../controllers/clubsController");
// Definir rutas y asociarlas con controladores
router.get("/", mainController.home);
router.get("/about", mainController.about);
router.get("/contact", mainController.contact);
router.post("/contact", mainController.saveContact);
router.get("/admin", mainController.admin);
router.get("/clubs", clubsController.list);
router.post("/clubs", clubsController.save);

module.exports = router;
