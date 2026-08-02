
const Producto = require('../models/Producto');



const descontarStock = async(idProducto, cantidad, session) => {

    const producto = await Producto.findById(idProducto).session(session);


    if (!producto){
        throw new Error(' Producto no encontrado');
    }

    if( producto.stock < cantidad){
        throw new Error(`No hay stock suficiente para: ${producto.nombre}`);
    }

    const nuevoStock = producto.stock - cantidad;

    const productoActualizado = await Producto.findByIdAndUpdate(
        idProducto,
        {stock: nuevoStock},
        { new: true, session}
    );

    return productoActualizado;
    
}

module.exports = { descontarStock };