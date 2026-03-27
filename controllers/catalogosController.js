const pool = require('../DB');

const obtenerAulas = async (req, res) => {
    const result = await pool.query('SELECT * FROM aulas ORDER BY nombre');
    res.json(result.rows);
};

const obtenerTiposReserva = async (req, res) => {
    const result = await pool.query('SELECT * FROM tipos_reserva ORDER BY nombre');
    res.json(result.rows);
};

const obtenerMaterias = async (req, res) => {
    const result = await pool.query('SELECT * FROM materias ORDER BY nombre');
    res.json(result.rows);
};

const obtenerProfesores = async (req, res) => {
    const result = await pool.query('SELECT * FROM profesores ORDER BY nombre_completo');
    res.json(result.rows);
};

module.exports = {
    obtenerAulas,
    obtenerTiposReserva,
    obtenerMaterias,
    obtenerProfesores
};