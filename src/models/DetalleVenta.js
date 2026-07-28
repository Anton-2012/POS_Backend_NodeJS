
const mongoose = require('mongoose');

const detalleVentaSchema = new mongoose.Schema({
    venta: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Venta',
        required: true
    },
    producto: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Venta',
        required: true
    },
    cantidad: { type: Number, required: true },
    precioUnitario: { type: Number, required: true },
    subTotal: { type: Number, required: true } 
}, { timestamps: true});

module.exports = mongoose.model('DetalleVenta', detalleVentaSchema);