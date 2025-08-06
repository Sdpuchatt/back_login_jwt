// routes/saludo.js

const express = require('express');
const router = express.Router();
const saludoController = require('../controllers/saludoController');

// GET /api/saludo
router.get('/', saludoController.obtenerSaludo);

module.exports = router;
