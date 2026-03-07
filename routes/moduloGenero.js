const { Router } = require('express');
const { validationResult, check } = require('express-validator');
const ModuloGenero = require('../models/moduloGenero');

const router = Router();

router.get('/', async function (req, res) {
    try {
        const modulos = await ModuloGenero.find();
        res.send(modulos);
    } catch (error) {
        console.error('ERROR EN moduloGenero:', error);
        res.status(500).send('Ocurrio un error: ' + error.stack);
    }
});

router.post('/',
    [
        check('nombre', 'nombre.requerido').not().isEmpty(),
        check('estado', 'estado.requerido').isIn(['Activo', 'Inactivo']),
    ],
    async function (req, res) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ messages: errors.array() });
            }
            let moduloGenero = new ModuloGenero();
            moduloGenero.nombre = req.body.nombre;
            moduloGenero.estado = req.body.estado;
            moduloGenero.fechaCreacion = new Date();
            moduloGenero.fechaActualizacion = new Date();
            moduloGenero.descripcion = req.body.descripcion || '';

            moduloGenero = await moduloGenero.save();

            res.send(moduloGenero);
        } catch (error) {
            console.log(error);
            res.status(500).send('Ocurrio un error');
        }
    }
);

router.put('/:moduloGeneroId',
    [
        check('nombre', 'nombre.requisito').not().isEmpty(),
        check('estado', 'estado.requerido').isIn(['Activo', 'Inactivo']),
    ],
    async function (req, res) {
        try {
            let moduloGenero = await ModuloGenero.findById(req.params.moduloGeneroId);
            if (!moduloGenero) {
                return res.status(404).send('modulo no existe');
            }
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ messages: errors.array() });
            }
            moduloGenero.nombre = req.body.nombre;
            moduloGenero.estado = req.body.estado;
            moduloGenero.fechaActualizacion = new Date();

            moduloGenero = await moduloGenero.save();

            res.send(moduloGenero);
        }
        catch (error) {
            console.log(error);
            res.status(500).send('Ocurrio un error');
        }
    }
);
router.get('/:moduloGeneroId', async function (req, res) {
    try {
        const moduloGenero = await ModuloGenero.findById(req.params.moduloGeneroId);
        if (!moduloGenero) {
            return res.status(404).send('Genero no existe');
        }
        res.send(moduloGenero);
    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrio un error');
    }
});

router.delete('/:moduloGeneroId', async function (req, res) {
    try {
        const moduloGenero = await ModuloGenero.findByIdAndDelete(req.params.moduloGeneroId);
        if (!moduloGenero) {
            return res.status(404).send('Genero no existe');
        }
        res.send({ message: 'Genero eliminado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrio un error');
    }
});

module.exports = router;