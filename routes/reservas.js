const express = require('express');
const router = express.Router();

const verificarToken = require('../middleware/auth');
const permitirRoles = require('../middleware/roles');

const {
    crearReserva,
    obtenerReservas,
    cambiarEstado
} = require('../controllers/reservasController');

router.get('/', verificarToken, obtenerReservas);

// crear reserva
router.post('/',
    verificarToken,
    permitirRoles('administrador', 'operador', 'usuario'),
    crearReserva
);

router.put('/:id/estado',
    verificarToken,
    permitirRoles('administrador', 'operador'),
    cambiarEstado
);

module.exports = router;