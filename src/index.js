//el que escucha peticiones y hace rutas como POST, GET, etc
const express = require('express');
// el ODM define schemas, tiene metodos listos para usar y valida datos
const mongoose = require('mongoose');
//permitir que se comunique 
const cors = require('cors');
// para que lea el .env
require('dotenv').config();

//para que no use el DNS de node JS ya que causa problemas
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

//importar rutas 
const productoRoutes = require('./routes/productoRoutes.js');
const colaboradorRoutes = require('./routes/colaboradorRoute.js');
const ventaRoutes = require('./routes/ventaRoute.js');

const app = express();

//el Middleware
app.use(cors());
app.use(express.json());

// ruta de prueba
app.get('/', (req, res) => {

    res.send('API POS operativa');
});

//usar rutas
app.use('/api/productos', productoRoutes);
app.use('/api/colaboradores', colaboradorRoutes);
app.use('/api/ventas', ventaRoutes);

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
