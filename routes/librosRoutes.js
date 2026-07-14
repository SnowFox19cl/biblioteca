const express = require('express');
const router = express.router();
const controller = require('../controller/librosController');

router.get('/',controller.listar);
router.post('/',controller.agregar);
router.put('/:id',controller.editar);
router.delete('/:id', controller.borrar);

module.exports = router;