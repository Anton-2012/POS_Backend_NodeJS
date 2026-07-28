
//mando a llamar a express porque lo voy a usar para hacer rutas
const express = require( 'express');
const router = express.Router();

//importo todas las funciones para darles una ruta
const {

    crearProducto,
    obtenerProductos,
    obtenerProductoPorId,
    actualizarProducto,
    desactivarProducto


} = require('../controllers/productoController');

// defino las rutas

router.post('/', crearProducto);
router.get('/', obtenerProductos);
router.get('/:id', obtenerProductoPorId);
router.put('/:id', actualizarProducto);
router.patch('/:id', desactivarProducto);


//exporto para poder importarlo en el index
module.exports = router;