const express = require('express');
const perfilController = require('../controllers/perfilController');

const router = express.Router();

//Aplicando o GET /perfil.

router.get('/perfil', perfilController.mostrarPerfil);

module.exports = router;