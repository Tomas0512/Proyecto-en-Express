require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const bovinesRoutes = require('./routes/bovines');
const farmsRoutes = require('./routes/farms');

const app = express();

// Middlewares generales
app.use(cors());
app.use(express.json());

// Conexión a la base de datos
connectDB();

// Desactivar validación JSON Schema de MongoDB (viene del backup)
mongoose.connection.once('open', async () => {
  try {
    await mongoose.connection.db.command({ collMod: 'farms', validator: {} });
    await mongoose.connection.db.command({ collMod: 'users', validator: {} });
    console.log('✅ Validación de MongoDB desactivada para farms y users');
  } catch {
    // Ignorar si ya fue desactivado o no existe la colección
  }
});

// Ruta de prueba
app.get('/', (_req, res) => {
  res.json({ mensaje: 'API funcionando correctamente 🚀' });
});

// Rutas
app.use('/api/auth', authRoutes); // públicas: /register y /login
app.use('/api/bovines', bovinesRoutes);
app.use('/api/farms', farmsRoutes);

// Manejo de rutas no encontradas
app.use((_req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
