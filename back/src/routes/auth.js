const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();


// Mock DB (para ejemplo). En producción use DB real.
const users = [];
const JWT_SECRET = 'replace-with-strong-secret';


// Registro (cifrado estático/dinámico explicado):
router.post('/register', async (req, res, next) => {
try {
const { email, password, name } = req.body;
if (!email || !password) return res.status(400).json({ message: 'Faltan datos' });
const salt = await bcrypt.genSalt(10); // dinámico
const hashed = await bcrypt.hash(password, salt);
const user = { id: users.length+1, email, name, password: hashed };
users.push(user);
res.json({ message: 'Usuario creado', userId: user.id });
} catch (err) { next(err); }
});


// Login (compara hashed, retorna JWT para sesión dinámica)
router.post('/login', async (req, res, next) => {
try {
const { email, password } = req.body;
const user = users.find(u => u.email === email);
if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });
const match = await bcrypt.compare(password, user.password);
if (!match) return res.status(401).json({ message: 'Credenciales inválidas' });
const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '2h' });
res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
} catch (err) { next(err); }
});


module.exports = router;