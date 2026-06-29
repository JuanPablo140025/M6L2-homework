// server.js
const express = require('express');
const app = express();
const PORT = 3000;
const videojuegosRouter = require('./routes/videojuegos');
// Middleware para parsear JSON 
app.use(express.json());

// Ruta de bienvenida en la raíz
app.get('/', (req, res) => {
    res.send('¡Mi servidor de videojuegos propio está funcionando correctamente!');
});

// Conectamos nuestra ruta modular bajo el endpoint /videojuegos
app.use('/videojuegos', videojuegosRouter);

app.listen(PORT, () => {
    console.log(`Servidor corriendo con éxito en http://localhost:${PORT}`);
});