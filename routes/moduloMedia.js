const { Router } = require('express');
const ModuloMedia = require('../models/moduloMedia');
const { validarModuloMedia } = require('../helpers/validar-moduloMedia');

const router = Router();

router.get('/', async function (req, res) {
    try {
        const modulos = await ModuloMedia.find().populate([
            { path: 'generoPrincipal', select: 'nombre' },
            { path: 'directorPrincipal', select: 'nombre' },
            { path: 'productora', select: 'nombre' },
            { path: 'tipo', select: 'nombre' }
        ]);
        res.send(modulos);
    } catch (error) {
        console.log(error);
        res.status(500).send('Ocurrio un error')
    }
});

router.post('/', async function (req, res) {
    try {
        const validaciones = validarModuloMedia(req);
        if (validaciones.length > 0) {
            return res.status(400).send(validaciones);
        }
        const existeModuloMediaPorSerie = await ModuloMedia.findOne({ serial: req.body.serial });
        if (existeModuloMediaPorSerie) {
            return res.status(400).send('ya existe la serie');
        }

        let moduloMedia = new ModuloMedia();
        moduloMedia.serial = req.body.serial;
        moduloMedia.titulo = req.body.titulo;
        moduloMedia.sipnosis = req.body.sipnosis;
        moduloMedia.urlPelicula = req.body.urlPelicula;
        moduloMedia.portada = req.body.portada;
        moduloMedia.fechaCreacion = new Date();
        moduloMedia.fechaActualizacion = new Date();
        moduloMedia.anoEstreno = req.body.anoEstreno;
        moduloMedia.generoPrincipal = req.body.generoPrincipal;
        moduloMedia.directorPrincipal = req.body.directorPrincipal;
        moduloMedia.productora = req.body.productora;
        moduloMedia.tipo = req.body.tipo;

        moduloMedia = await moduloMedia.save();
        res.send(moduloMedia);
    } catch (error) {
        console.log(error);
        res.status(500).send('Ocurio un error :( ')
    }
});

router.put('/:moduloMediaId', async function (req, res) {
    try {
        let moduloMedia = await ModuloMedia.findById(req.params.moduloMediaId);
        if (!moduloMedia) {
            return res.status(400).send('Modulomedia no existe');
        }

        const existeModuloMediaPorSerie = await ModuloMedia.findOne({ serial: req.body.serial, _id: { $ne: moduloMedia._id } });
        if (existeModuloMediaPorSerie) {
            return res.status(400).send('ya existe :) ');
        }

        const validaciones = validarModuloMedia(req);
        if (validaciones.length > 0) {
            return res.status(400).send(validaciones);
        }

        moduloMedia.serial = req.body.serial;
        moduloMedia.titulo = req.body.titulo;
        moduloMedia.sipnosis = req.body.sipnosis;
        moduloMedia.urlPelicula = req.body.urlPelicula;
        moduloMedia.portada = req.body.portada;
        moduloMedia.fechaActualizacion = new Date();
        moduloMedia.anoEstreno = req.body.anoEstreno;
        moduloMedia.generoPrincipal = req.body.generoPrincipal;
        moduloMedia.directorPrincipal = req.body.directorPrincipal;
        moduloMedia.productora = req.body.productora;
        moduloMedia.tipo = req.body.tipo;

        moduloMedia = await moduloMedia.save();

        res.send(moduloMedia);
    } catch (error) {
        console.log(error);
        res.status(500).send('ocurrio un error al consultar');
    }
});

router.get('/:moduloMediaId', async function (req, res) {
    try {
        const moduloMedia = await ModuloMedia.findById(req.params.moduloMediaId);
        if (!moduloMedia) {
            return res.status(404).send('modulo no existe');
        }
        res.send(moduloMedia);
    } catch (error) {
        console.log(error);
        res.status(500).send('ocurrio un error');
    }
});
router.delete('/:moduloMediaId', async function (req, res) {
    try {
        const moduloMedia = await ModuloMedia.findByIdAndDelete(req.params.moduloMediaId);
        if (!moduloMedia) {
            return res.status(404).send('Media no existe');
        }
        res.send({ message: 'Media eliminada correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrio un error');
    }
});

module.exports = router;