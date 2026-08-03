
const Venta = require('../models/Venta');
const ventaServie = require('../service/ventaService');

const crearVenta = async (req, res) => {
    try{

        const nuevaVenta = await ventaServie.crearVentaConDetalle(req.body);

        res.status(201).json(nuevaVenta);
        }catch(error){

        console.error(' Error', error);
        res.status(400).json({mensaje: error.message});
    }
}

const obtenerVentas = async(req, res) => {

    try{
        const ventas = await Venta.find();

        res.status(200).json(ventas);
    } catch(error){
        console.error(' Error: ', error);
        res.status(500).json({mensaje: error.message});
    }
}

const obtenerProductoPorId = async (req,res) =>{

    try{

        const ventas =  await Venta.findById(req.params.id);

        if (!ventas) {
            return res.status(404).json({ mensaje: 'Venta no encontrada' });
        }

        res.status(200).json(ventas);
    }catch(error){
        console.error(' Error', error);
        res.status(500).json({ mensaje: error.message});
      
    }

}

module.exports = {crearVenta, obtenerVentas, obtenerProductoPorId};