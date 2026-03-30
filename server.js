const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const reservasRoutes = require('./routes/reservas');
const catalogosRoutes = require('./routes/catalogos');

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// 🔌 rutas API
app.use('/api/reservas', reservasRoutes);
app.use('/api/auth', authRoutes);
app.use('/api', catalogosRoutes);

// 📁 servir archivos frontend
app.use(express.static(path.join(__dirname, 'frontend')));


// 🚪 ruta principal → login
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'login.html'));
});

const PORT = 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});