const express = require('express');
const Bovine = require('../models/Bovine');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

// POST /api/bovines
router.post('/', async (req, res) => {
  try {
    const data = { ...req.body, registeredBy: req.usuario.id };
    const bovino = new Bovine(data);
    await bovino.save({ bypassDocumentValidation: true });
    res.status(201).json(bovino);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear bovino.', error: error.message });
  }
});

// GET /api/bovines
router.get('/', async (_req, res) => {
  try {
    const bovinos = await Bovine.find()
      .populate('farmId', 'name farmIdentifier')
      .sort({ createdAt: -1 });
    res.json(bovinos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener bovinos.', error: error.message });
  }
});

// GET /api/bovines/:id
router.get('/:id', async (req, res) => {
  try {
    const bovino = await Bovine.findById(req.params.id)
      .populate('farmId', 'name farmIdentifier');
    if (!bovino) {
      return res.status(404).json({ mensaje: 'Bovino no encontrado.' });
    }
    res.json(bovino);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener bovino.', error: error.message });
  }
});

// PUT /api/bovines/:id
router.put('/:id', async (req, res) => {
  try {
    const bovino = await Bovine.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!bovino) {
      return res.status(404).json({ mensaje: 'Bovino no encontrado.' });
    }
    res.json(bovino);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar bovino.', error: error.message });
  }
});

// DELETE /api/bovines/:id
router.delete('/:id', async (req, res) => {
  try {
    const bovino = await Bovine.findByIdAndDelete(req.params.id);
    if (!bovino) {
      return res.status(404).json({ mensaje: 'Bovino no encontrado.' });
    }
    res.json({ mensaje: 'Bovino eliminado correctamente.' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar bovino.', error: error.message });
  }
});

module.exports = router;
