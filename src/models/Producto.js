
//se llama a mongoose
const mongoose = require('mongoose');

//se hace el esquema en JSON
const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true},
    precio: { type: Number, required: true},
    stock: { type: Number, default: 0},
    activo: { type: Boolean, default: true }
}, {timestamps: true});

//se exporta a MongoDB
module.exports = mongoose.model('Producto', productoSchema);