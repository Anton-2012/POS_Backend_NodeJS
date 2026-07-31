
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

        res.status(200).json(colaboradores);

    }catch(error){

        console.error( ' Error', error );
        res.status(500).json({mensaje: error.message});

    }
};