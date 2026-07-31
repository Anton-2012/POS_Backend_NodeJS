

//importar con ruta relativa, vanilla
// require es de node js
const Producto = require('../models/Producto');

//función async 
//req res es de Express para peticiones http
//crear producto 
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



const obtenerProductos = async(req, res) => {

    try{
        // 1. mandar a traer todos los productos de la colección
        const productos = await Producto.find();

        //2. reponder el status con 200 el ok y con la lista
        res.status(200).json(productos);

    } catch(error){
        console.error(' Error: ', error);
        res.status(500).json({mensaje: error.message});
    }
}

const obtenerProductoPorId = async (req,res) =>{
    try{

        // 1. traer el id desde la url
        const producto = await Producto.findById(req.params.id);

        //2. Si no hay ningun producto con ese id, el mongoose
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        //si sí existe
        res.status(200).json(producto);

    }catch(error) {
        console.error(' Error', error);
        res.status(500).json({ mensaje: error.message});

    }
}

const actualizarProducto = async(req, res) =>{
    try{

        const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true});

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        //si sí existe
        res.status(200).json(producto);

    }catch(error){
        console.error(' Error', error);
        res.status(400).json({ mensaje: error.message});

    }
}

const desactivarProducto = async(req, res) =>{
    try{
        // aquí actualiza un atributo, parecido al .set()
        const producto = await Producto.findByIdAndUpdate(req.params.id, { activo: false}, { new: true});

    if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
    res.status(200).json(producto);

    }catch(error){
        console.error(' Error', error);
        res.status(500).json({ mensaje: error.message});
    }

    
}
// sistema de módulos de Node JS, se expone código para que otro lo use
module.exports = { crearProducto, obtenerProductos, obtenerProductoPorId, actualizarProducto, desactivarProducto};