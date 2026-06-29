// routes/videojuegos.js
const express = require('express');
const router = express.Router();
const videojuegos = require('../data/datos'); // Importamos tus datos

// GET /videojuegos -> Devuelve todo el array
router.get('/', (req, res) => {
    res.json(videojuegos);
});

// POST /videojuegos -> Recibe un juego nuevo y lo guarda
router.post('/', (req, res) => {
    const nuevoVideojuego = req.body;

    // Validación por si mandan algo vacío
    if (!nuevoVideojuego.titulo || !nuevoVideojuego.plataforma) {
        return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    // Auto-incremento del ID
    const ultimoId = videojuegos.length > 0 ? videojuegos[videojuegos.length - 1].id : 0;
    
    const videojuegoParaGuardar = {
        id: ultimoId + 1,
        titulo: nuevoVideojuego.titulo,
        plataforma: nuevoVideojuego.plataforma,
        genero: nuevoVideojuego.genero || "Desconocido"
    };

    videojuegos.push(videojuegoParaGuardar);

    // Mandamos el 201 Created que exige la rúbrica
    res.status(201).json({
        mensaje: "Videojuego registrado con éxito",
        videojuego: videojuegoParaGuardar
    });
});

module.exports = router;