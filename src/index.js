const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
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

mongoose.connect(MONGO_URI)
.then(() => {
    console.log(" Conexión exitos a MongoDB Atlas");
    app.listen(PORT, () => {
        console.log(` Servidor corriendo en http://localhost:${PORT}`);
    });
})
.catch((error) =>{
    console.error(' Error de conexión a la base de datos:', error);
});