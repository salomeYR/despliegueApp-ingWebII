const { Schema, model } = require('mongoose');

const moduloMediaSchema = Schema({
    serial: {
        type: String,
        required: true,
        unique: true,
    },
    titulo: {
        type: String,
        required: true,
    },
    sipnosis: {
        type: String,
        required: true,
    },
    urlPelicula: {
        type: String,
        required: true,
    },
    portada: {
        type: String,
        required: true,
    },
    fechaCreacion: {
        type: Date,
        required: true,
    },
    fechaActualizacion: {
        type: Date,
        required: true,
    },
    anoEstreno: {
        type: Date,
        required: true,
    },
    generoPrincipal: {
        type: Schema.Types.ObjectId,
        ref: 'moduloGenero',
        required: true,
    },
    directorPrincipal: {
        type: Schema.Types.ObjectId,
        ref: 'moduloDirector',
        required: true,
    },
    productora: {
        type: Schema.Types.ObjectId,
        ref: 'moduloProductora',
        required: true,
    },
    tipo: {
        type: Schema.Types.ObjectId,
        ref: 'moduloTipo',
        required: true,
    }
});

module.exports = model('moduloMedia', moduloMediaSchema);