require('dotenv').config();
const dns = require('node:dns');
dns.setDefaultResultOrder('ipv4first');

const express = require('express');
const cors = require('cors');
const { getConnection } = require('./db/db-connection-mongo');

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/moduloGenero', require('./routes/moduloGenero'));
app.use('/moduloDirector', require('./routes/moduloDirector'));
app.use('/moduloProductora', require('./routes/moduloProductora'));
app.use('/moduloTipo', require('./routes/moduloTipo'));
app.use('/moduloMedia', require('./routes/moduloMedia'));

// Database connection & Server start
const startServer = async () => {
    try {
        await getConnection();
        app.listen(port, () => {
            console.log(`--- Servidor corriendo en el puerto ${port} ---`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
    }
};

startServer();