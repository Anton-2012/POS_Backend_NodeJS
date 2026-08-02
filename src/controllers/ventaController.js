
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