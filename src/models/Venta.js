
const mongoose = require('mongoose');

const ventaSchema = new mongoose.Schema({
    fecha: { type: Date, default: Date.now },
    total: { type: Number, required: true},
    cancelada: { type: Boolean, default: false},
    colaborador: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Colaborador',
        required: true
    }
}, {timestamps: true});

module.exports = mongoose.model('Venta', ventaSchema);