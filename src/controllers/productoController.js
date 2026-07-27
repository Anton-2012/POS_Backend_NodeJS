

//importar con ruta relativa, vanilla
// require es de node js
const Producto = require('../models/Producto');

//función async 
//req res es de Express para peticiones http
const crearProducto = async (req, res) => {
    try{

        

        // 1.-recibir datos (req.body, req.parame, o req.query)
        // Producto.create es de Mongoose
        const nuevoProducto = await Producto.create(req.body);
        // 2.- ejecutar la operación con el modelo Mongoose
        // metodos de Express 
        res.status(201).json(nuevoProducto);
        // 3.- Responder con res.json() y el estatus correcto

    } catch(error){
        // 4.- manejar el error
         console.error(' Error:', error);
         res.status(400).json({ mensaje: error.message});
    }
};


// sistema de módulos de Node JS, se expone código para que otro lo use
module.exports = { crearProducto };