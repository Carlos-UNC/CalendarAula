const pool = require('../DB');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET = 'clave_secreta'; // luego se puede mejorar

const login = async (req, res) => {
    try {
        const { nombre_usuario, password } = req.body;

        const result = await pool.query(
            'SELECT * FROM usuarios WHERE nombre_usuario = $1',
            [nombre_usuario]
        );

        if (result.rows.length === 0) {
            return res.status(400).json({
                error: 'Usuario no encontrado'
            });
        }

        const usuario = result.rows[0];

        // ⚠️ por ahora comparamos texto plano
        // luego usamos bcrypt
        if (usuario.password !== password) {
            return res.status(400).json({
                error: 'Contraseña incorrecta'
            });
        }

        // 🔑 crear token
        const token = jwt.sign(
            {
                id: usuario.id,
                rol: usuario.rol
            },
            SECRET,
            { expiresIn: '8h' }
        );

        res.json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre_completo,
                rol: usuario.rol
            }
        });

    } catch (error) {
        res.status(500).json({
            error: 'Error en el servidor'
        });
    }
};

module.exports = {
    login
};