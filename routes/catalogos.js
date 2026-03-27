const express = require('express');
const router = express.Router();

const verificarToken = require('../middleware/auth');
const {
    obtenerAulas,
    obtenerTiposReserva,
    obtenerMaterias,
    obtenerProfesores
} = require('../controllers/catalogosController');

router.get('/aulas', verificarToken, obtenerAulas);
router.get('/tipos_reserva', verificarToken, obtenerTiposReserva);
router.get('/materias', verificarToken, obtenerMaterias);
router.get('/profesores', verificarToken, obtenerProfesores);

module.exports = router;