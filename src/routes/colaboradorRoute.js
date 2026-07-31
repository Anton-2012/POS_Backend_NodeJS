const express = require( 'express');
const router = express.Router();

const{

    crearColaborador, 
    obtenerColaboradores, 
    obtenerColaboradorPorId, 
    actualizarcolaborador, 
    desactivarColaborador
    

} = require('../controllers/colaboradorController');
const { obtenerProductoPorId } = require('../controllers/productoController');

// defino las rutas

router.post('/', crearColaborador);
router.get('/', obtenerColaboradores);
router.get('/:id', obtenerProductoPorId);
router.put('/:id', actualizarcolaborador);
router.patch('/:id', desactivarColaborador);


module.exports = router;

