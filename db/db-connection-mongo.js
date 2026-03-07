const mongoose = require('mongoose');

const getConnection = async () => {
    try {
        const url = process.env.MONGO_URI;
        if (!url) {
            console.error('ERROR: MONGO_URI no está definida en el archivo .env');
            return;
        }
        await mongoose.connect(url);
        console.log('Conexión exitosa a MongoDB Atlas');
    } catch (error) {
        console.error('--- ERROR DE CONEXIÓN A MONGO ---');
        console.error('Mensaje:', error.message);
        console.error('Código:', error.code);
        console.error('Host:', error.hostname);
        console.error('--------------------------------');
    }
}
module.exports = {
    getConnection,
}