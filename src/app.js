const express = require('express');
const morgan = require('morgan'); // (Asumo que lo usas por los logs que salen en tu terminal)

const app = express();

// --- MIDDLEWARES --- (¡Esta es la parte clave!)
app.use(morgan('dev'));
app.use(express.json()); // <--- ESTO PERMITE QUE EL SERVIDOR LEA EL req.body
app.use(express.urlencoded({ extended: false }));

// --- RUTAS ---
app.use('/api/empleados', require('./routes/empleados.routes'));

module.exports = app;