const express = require('express');
const router = express.Router();
const { doParallelTasks } = require('../utils/concurrency');


// Ruta que recibe formulario y demuestra concurrencia (ejemplo simple)
router.post('/', async (req, res, next) => {
try {
const payload = req.body; // validar en producción
// Simular 3 tareas asíncronas que pueden ejecutarse en paralelo
const results = await doParallelTasks([payload, payload, payload]);
res.json({ saved: true, results });
} catch (err) { next(err); }
});


module.exports = router;