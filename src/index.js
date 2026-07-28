//el que escucha peticiones y hace rutas como POST, GET, etc
const express = require('express');
// el ODM define schemas, tiene metodos listos para usar y valida datos
const mongoose = require('mongoose');
//permitir que se comunique 
const cors = require('cors');
// para que lea el .env
require('dotenv').config();

const app = express();

//el Middleware
app.use(cors());
app.use(express.json());

// ruta de prueba
app.get('/', (req, res) => {

    res.send('API POS operativa');
});

// variables del .env
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.set('strictQuery', false);

mongoose.connect(MONGO_URI)
.then(() => {
    console.log(" Conexión exitosa a MongoDB Atlas");
    app.listen(PORT, () => {
        console.log(` Servidor corriendo en http://localhost:${PORT}`);
    });
})
.catch((error) =>{
    console.error(' Error de conexión a la base de datos:', error);
});


// importar los modelos para prueba (prueba)
require('./models/Producto');
require('./models/Colaborador');
require('./models/Venta');
require('./models/DetalleVenta.js');