
const mongoose = require('mongoose');
const Venta = require('../models/Venta');
const Colaborador = require('../models/Colaborador');
const DetalleVenta = require('../models/DetalleVenta');
const productoService = require('../service/productoService');

const crearVentaConDetalle = async (datosVenta) =>{

    const session = await mongoose.startSession();
    session.startTransaction();

    

    try{
        //validar el id del empleado
        const colaboradorExiste = await Colaborador.findById(datosVenta.colaborador).session(session);
        if (!colaboradorExiste){
            throw new Error(' Colaborador no existe');
        }
        // crear venta (id y total 0)
        const [nuevaVenta] = await Venta.create(
            [{colaborador : datosVenta.colaborador, total: 0}],
            { session} 
        );

        let totalVenta = 0;
        // relacionar productos (validar ids existentes con throw) un for
         // validar stock un for o función que haga throw
        for  (const elemento of  datosVenta.productos){
            const productoActualizado = await productoService.descontarStock(
                elemento.producto,
                elemento.cantidad,
                session
            );
            // calcular sub total y total
            const subTotal = productoActualizado.precio * elemento.cantidad;

            //crear el DetalleVenta
            await  DetalleVenta.create(
                [
                    {
                        venta: nuevaVenta._id,
                        producto: elemento.producto,
                        cantidad: elemento.cantidad,
                        precioUnitario: productoActualizado.precio,
                        subTotal: subTotal
                    }
                ],
                { session}
            );
            
            totalVenta = totalVenta + subTotal;
        }

        await Venta.findByIdAndUpdate(
            nuevaVenta._id,
            {total: totalVenta},
            { session}
        );
        

        // actualizar total de venta

        await session.commitTransaction();

        //retornar 
        return nuevaVenta;
    }catch(error){
        await session.abortTransaction();
        throw error;

    }finally{
        session.endSession();
    }

}

module.exports = { crearVentaConDetalle};