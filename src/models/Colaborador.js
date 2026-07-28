
const mongoose = require('mongoose');

const colaboradorSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    usuario: { type: String, required: true, unique: true},
    password: { type: String, required: true },
    rol: {type: String, required: true },
    activo: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Colaborador', colaboradorSchema);
