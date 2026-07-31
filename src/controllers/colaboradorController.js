
<<<<<<< HEAD
//importar ruta relativa de nuevo
//aquí se usa Node js
const Colaborador = require('../models/Colaborador');
const { obtenerProductoPorId } = require('./productoController');

//se usa async y a Express para peticiones HTTP
//crear colaborador
const crearColaborador = async(req, res) =>{

    try{

    // recibir los datos
    const nuevoColaborador = await Colaborador.create(req.body);

    res.status(201).json(nuevoColaborador);
    }catch(error){

        console.error (' Error', error);
        res.status(400).json({mensaje: error.message});
    }
};

//obtener colaboradores
const obtenerColaboradores = async(req, res) =>{

    try{
        const  colaboradores = await Colaborador.find();

        res.status(200).json(colaboradores);

    }catch(error){
        console.error(' Error: ', error);

        res.status(500).json({mensaje: error.message});
    }
}

const obtenerColaboradorPorId = async(req, res) =>{
    try{

        const colaboradores = await Colaborador.findById(req.params.id);

        if(!colaboradores){
            return res.status(404).json({ mensaje: 'Producto no encontrado'});
        }

        res.status(200).json(colaboradores);

    }catch(error){
        console.error(' Error:', error);
        res.status(500).json( {mensaje: error.message});
    }
}

const actualizarcolaborador = async(req, res) => {

    try{

        const colaboradores = await Colaborador.findByIdAndUpdate(req.params.id, req.body, {new: true});

        if(!colaboradores){
            return res.status(404).json({ mensaje: 'Colaborador no encontrado'});
        }
=======
const Colaborador = require('../models/Colaborador');


const crearColaborador = async (req, res) => {
    try{

        const nuevoColaborador = await Colaborador.create(req.body);

        res.status(201).json(nuevoColaborador);
    }catch(error){

        console.error(' Error:', error);
        res.status(400).json({ mensaje: error.message});
    }
}

const obtenerColaborador = async (req, res) =>{

    try{
        const colaboradores = await Colaborador.find();
>>>>>>> 3af1591c7eb50e3174515dcc95afb1a2c63ccdf6

        res.status(200).json(colaboradores);

    }catch(error){
<<<<<<< HEAD
        console.error(' Error', error);
        res.status(400).json( {mensaje: error.message} );

    }
}

const desactivarColaborador = async(res, res) => {

    try{
        const colaboradores = await Colaborador.findByIdAndUpdate(res.params.id, { activo : false}, {new: true});

        if(!colaboradores){
            return res.status(404).json({ mensaje: ' colaborador no encontrado'});
        }

        res.status(200).json(colaboradores);

    }catch(error){
        console.error( 'Error', error);
        res.status(500).json({ mensaje: error.message});
    }
}

module.exports = {crearColaborador, obtenerColaboradores, obtenerColaboradorPorId, actualizarcolaborador, desactivarColaborador };
=======

        console.error( ' Error', error );
        res.status(500).json({mensaje: error.message});

    }
};
>>>>>>> 3af1591c7eb50e3174515dcc95afb1a2c63ccdf6
