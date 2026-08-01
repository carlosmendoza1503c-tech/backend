const mongoose = require('mongoose');

// Usamos la IP 127.0.0.1 para evitar problemas comunes de resolución con localhost
const URI = 'mongodb://admin:admin@127.0.0.1:27018/empleados?authSource=admin';
mongoose.connect(URI)
    .then(db => console.log('Base de datos conectada con éxito'))
    .catch(err => console.error('Error al conectar la base de datos:', err));

module.exports = mongoose;


