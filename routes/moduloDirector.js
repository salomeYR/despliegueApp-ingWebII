const { Router } = require('express');
const ModuloDirector = require('../models/moduloDirector');
const { validationResult, check } = require('express-validator');

const router = Router();

router.get('/', async function (req, res) {
    try {
        const modulos = await ModuloDirector.find();
        res.send(modulos);
    } catch (error) {
        console.log(error);
        res.status(500).send('Ocurrio un error')
    }
});
router.get('/:moduloDirectorId', async function (req, res) {
    try {
        const moduloDirector = await ModuloDirector.findById(req.params.moduloDirectorId);
        if (!moduloDirector) {
            return res.status(404).send('Director no existe');
        }
        res.send(moduloDirector);
    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrio un error');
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
            let moduloDirector = new ModuloDirector();
            moduloDirector.nombre = req.body.nombre;
            moduloDirector.estado = req.body.estado;
            moduloDirector.fechaCreacion = new Date();
            moduloDirector.fechaActualizacion = new Date();

            moduloDirector = await moduloDirector.save();
            res.send(moduloDirector);
        } catch (error) {
            console.error(error);
            res.status(500).send('Ocurrio un error');
        }
    }
);

router.put('/:moduloDirectorId',
    [
        check('nombre', 'nombre.requerido').not().isEmpty(),
        check('estado', 'estado.requerido').isIn(['Activo', 'Inactivo']),
    ],
    async function (req, res) {
        try {
            let moduloDirector = await ModuloDirector.findById(req.params.moduloDirectorId);
            if (!moduloDirector) {
                return res.status(404).send('Director no existe');
            }
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ messages: errors.array() });
            }
            moduloDirector.nombre = req.body.nombre;
            moduloDirector.estado = req.body.estado;
            moduloDirector.fechaActualizacion = new Date();

            moduloDirector = await moduloDirector.save();
            res.send(moduloDirector);
        } catch (error) {
            console.error(error);
            res.status(500).send('Ocurrio un error');
        }
    }
);

router.delete('/:moduloDirectorId', async function (req, res) {
    try {
        const moduloDirector = await ModuloDirector.findByIdAndDelete(req.params.moduloDirectorId);
        if (!moduloDirector) {
            return res.status(404).send('Director no existe');
        }
        res.send({ message: 'Director eliminado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrio un error');
    }
});

module.exports = router;