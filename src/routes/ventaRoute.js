//mando a llamar a express porque lo voy a usar para hacer rutas
const express = require( 'express');
const router = express.Router();

//importo todas las funciones para darles una ruta
const {

    crearVenta


} = require('../controllers/ventaController');

// defino las rutas

router.post('/', crearVenta);



//exporto para poder importarlo en el index
module.exports = router;