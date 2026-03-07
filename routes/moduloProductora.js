const { Router } = require('express');
const ModuloProductora = require('../models/moduloProductora');
const { validationResult, check } = require('express-validator');

const router = Router();

router.get('/', async function (req, res) {
    try {
        const modulos = await ModuloProductora.find();
        res.send(modulos);
    } catch (error) {
        console.log(error);
        res.status(500).send('Ocurrio un error')
    }
});
router.get('/:moduloProductoraId', async function (req, res) {
    try {
        const moduloProductora = await ModuloProductora.findById(req.params.moduloProductoraId);
        if (!moduloProductora) {
            return res.status(404).send('Productora no existe');
        }
        res.send(moduloProductora);
    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrio un error');
    }
});

router.post('/',
    [
        check('nombre', 'nombre.requerido').not().isEmpty(),
        check('estado', 'estado.requerido').isIn(['Activo', 'Inactivo']),
        check('slogan', 'slogan.requerido').not().isEmpty(),
        check('descripcion', 'descripcion.requerido').not().isEmpty(),
    ],
    async function (req, res) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ messages: errors.array() });
            }
            let moduloProductora = new ModuloProductora();
            moduloProductora.nombre = req.body.nombre;
            moduloProductora.estado = req.body.estado;
            moduloProductora.slogan = req.body.slogan;
            moduloProductora.descripcion = req.body.descripcion;
            moduloProductora.fechaCreacion = new Date();
            moduloProductora.fechaActualizacion = new Date();

            moduloProductora = await moduloProductora.save();
            res.send(moduloProductora);
        } catch (error) {
            console.error(error);
            res.status(500).send('Ocurrio un error');
        }
    }
);

router.put('/:moduloProductoraId',
    [
        check('nombre', 'nombre.requerido').not().isEmpty(),
        check('estado', 'estado.requerido').isIn(['Activo', 'Inactivo']),
    ],
    async function (req, res) {
        try {
            let moduloProductora = await ModuloProductora.findById(req.params.moduloProductoraId);
            if (!moduloProductora) {
                return res.status(404).send('Productora no existe');
            }
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ messages: errors.array() });
            }
            moduloProductora.nombre = req.body.nombre;
            moduloProductora.estado = req.body.estado;
            if (req.body.slogan) moduloProductora.slogan = req.body.slogan;
            if (req.body.descripcion) moduloProductora.descripcion = req.body.descripcion;
            moduloProductora.fechaActualizacion = new Date();

            moduloProductora = await moduloProductora.save();
            res.send(moduloProductora);
        } catch (error) {
            console.error(error);
            res.status(500).send('Ocurrio un error');
        }
    }
);

router.delete('/:moduloProductoraId', async function (req, res) {
    try {
        const moduloProductora = await ModuloProductora.findByIdAndDelete(req.params.moduloProductoraId);
        if (!moduloProductora) {
            return res.status(404).send('Productora no existe');
        }
        res.send({ message: 'Productora eliminada correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrio un error');
    }
});

module.exports = router;