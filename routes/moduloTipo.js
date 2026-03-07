const { Router } = require('express');
const ModuloTipo = require('../models/moduloTipo');
const { validationResult, check } = require('express-validator');

const router = Router();

router.get('/', async function (req, res) {
    try {
        const modulos = await ModuloTipo.find();
        res.send(modulos);
    } catch (error) {
        console.log(error);
        res.status(500).send('Ocurrio un error')
    }
});
router.get('/:moduloTipoId', async function (req, res) {
    try {
        const moduloTipo = await ModuloTipo.findById(req.params.moduloTipoId);
        if (!moduloTipo) {
            return res.status(404).send('Tipo no existe');
        }
        res.send(moduloTipo);
    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrio un error');
    }
});

router.post('/',
    [
        check('nombre', 'nombre.requerido').not().isEmpty(),
        check('descripcion', 'descripcion.requerido').not().isEmpty(),
    ],
    async function (req, res) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ messages: errors.array() });
            }
            let moduloTipo = new ModuloTipo();
            moduloTipo.nombre = req.body.nombre;
            moduloTipo.descripcion = req.body.descripcion;
            moduloTipo.fechaCreacion = new Date();
            moduloTipo.fechaActualizacion = new Date();

            moduloTipo = await moduloTipo.save();
            res.send(moduloTipo);
        } catch (error) {
            console.error(error);
            res.status(500).send('Ocurrio un error');
        }
    }
);

router.put('/:moduloTipoId',
    [
        check('nombre', 'nombre.requerido').not().isEmpty(),
    ],
    async function (req, res) {
        try {
            let moduloTipo = await ModuloTipo.findById(req.params.moduloTipoId);
            if (!moduloTipo) {
                return res.status(404).send('Tipo no existe');
            }
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ messages: errors.array() });
            }
            moduloTipo.nombre = req.body.nombre;
            if (req.body.descripcion) moduloTipo.descripcion = req.body.descripcion;
            moduloTipo.fechaActualizacion = new Date();

            moduloTipo = await moduloTipo.save();
            res.send(moduloTipo);
        } catch (error) {
            console.error(error);
            res.status(500).send('Ocurrio un error');
        }
    }
);

router.delete('/:moduloTipoId', async function (req, res) {
    try {
        const moduloTipo = await ModuloTipo.findByIdAndDelete(req.params.moduloTipoId);
        if (!moduloTipo) {
            return res.status(404).send('Tipo no existe');
        }
        res.send({ message: 'Tipo eliminado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrio un error');
    }
});

module.exports = router;