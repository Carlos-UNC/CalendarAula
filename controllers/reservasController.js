const pool = require('../DB');

const obtenerReservas = async (req, res) => {
    try {
        const { fecha } = req.query;

        const result = await pool.query(`
            SELECT 
                r.*,
                a.nombre as aula_nombre,
                m.nombre as materia_nombre,
                o.nombre as orientacion
            FROM reservas r
            JOIN aulas a ON r.aula_id = a.id
            LEFT JOIN materias m ON r.materia_id = m.id
            LEFT JOIN orientaciones o ON m.orientacion_id = o.id
            WHERE r.fecha = $1
            AND r.estado = 'confirmada'
            ORDER BY r.hora_inicio
        `, [fecha]);

        res.json(result.rows);

    } catch (error) {
        res.status(500).json({ error: 'Error al obtener reservas' });
    }
};

const crearReserva = async (req, res) => {
    try {
        const {
            aula_id,
            tipo_reserva_id,
            profesor_id,
            materia_id,
            titulo,
            disertante,
            fecha,
            hora_inicio,
            hora_fin,
            observaciones
        } = req.body;

        // 👇 usuario viene del middleware JWT
        const usuario_creador_id = req.usuario.id;
        const rol = req.usuario.rol;

        // 🎯 definir estado según rol
        let estado = 'confirmada';

        if (rol === 'usuario') {
            estado = 'pendiente';
        }

        // operador y administrador → confirmada
        // (podrías hacerlo explícito si querés)

        const result = await pool.query(`
            INSERT INTO reservas (
                aula_id,
                tipo_reserva_id,
                profesor_id,
                materia_id,
                titulo,
                disertante,
                fecha,
                hora_inicio,
                hora_fin,
                estado,
                observaciones,
                usuario_creador_id
            )
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
            RETURNING *
        `, [
            aula_id,
            tipo_reserva_id,
            profesor_id || null,
            materia_id || null,
            titulo,
            disertante || null,
            fecha,
            hora_inicio,
            hora_fin,
            estado,
            observaciones,
            usuario_creador_id
        ]);

        res.json(result.rows[0]);

    } catch (error) {

        console.error("ERROR BD:", error);

        // 🔥 ERROR DE SUPERPOSICIÓN
        if (error.code === '23P01') {
            return res.status(400).json({
                error: 'Ya existe una reserva en ese horario para esa aula'
            });
        }

        // ❗ ERROR DE CHECK
        if (error.code === '23514') {
            return res.status(400).json({
                error: 'La hora de inicio debe ser menor que la hora de fin'
            });
        }

        // ❗ ERROR DE FK
        if (error.code === '23503') {
            return res.status(400).json({
                error: 'Datos relacionados inválidos (aula, tipo, etc)'
            });
        }

        res.status(500).json({
            error: 'Error interno del servidor'
        });
    }
};

const cambiarEstado = async (req, res) => {
    try {
        const { id } = req.params;
        const { estado } = req.body;

        const result = await pool.query(
            `UPDATE reservas
             SET estado = $1
             WHERE id = $2
             RETURNING *`,
            [estado, id]
        );

        res.json(result.rows[0]);

    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar' });
    }
};

module.exports = {
    obtenerReservas,
    crearReserva,
    cambiarEstado
};