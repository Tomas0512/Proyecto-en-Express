const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

function generarToken(usuario) {
  return jwt.sign(
    { id: usuario._id, email: usuario.email, firstName: usuario.firstName, lastName: usuario.lastName },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const {
      firstName, lastName, email, documentNumber,
      documentType, phone, password,
    } = req.body;

    if (!firstName || !lastName || !email || !documentNumber || !documentType || !phone || !password) {
      return res.status(400).json({
        mensaje: 'Todos los campos son obligatorios: firstName, lastName, email, documentNumber, documentType, phone, password',
      });
    }

    const existeEmail = await User.findOne({ email });
    if (existeEmail) {
      return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email.' });
    }

    const existeDocumento = await User.findOne({ documentNumber });
    if (existeDocumento) {
      return res.status(409).json({ mensaje: 'Ya existe un usuario con ese documento.' });
    }

    const nuevoUsuario = new User({
      firstName, lastName, email, documentNumber,
      documentType, phone, hashedPassword: password,
    });
    await nuevoUsuario.save({ bypassDocumentValidation: true });

    const token = generarToken(nuevoUsuario);

    res.status(201).json({
      mensaje: 'Usuario registrado correctamente.',
      usuario: nuevoUsuario,
      token,
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al registrar usuario.', error: error.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ mensaje: 'email y password son obligatorios.' });
    }

    const usuario = await User.findOne({ email });
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales inválidas.' });
    }

    const passwordValida = await usuario.compararPassword(password);
    if (!passwordValida) {
      return res.status(401).json({ mensaje: 'Credenciales inválidas.' });
    }

    const token = generarToken(usuario);

    res.json({
      mensaje: 'Login exitoso.',
      usuario,
      token,
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión.', error: error.message });
  }
});

module.exports = router;
