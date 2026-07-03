const express = require('express');
const Farm = require('../models/Farm');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

// POST /api/farms
router.post('/', async (req, res) => {
  try {
    const data = { ...req.body, ownerId: req.usuario.id };
    const finca = new Farm(data);
    await finca.save({ bypassDocumentValidation: true });
    res.status(201).json(finca);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear finca.', error: error.message });
  }
});

// GET /api/farms
router.get('/', async (_req, res) => {
  try {
    const fincas = await Farm.find()
      .populate('ownerId', 'firstName lastName email')
      .sort({ createdAt: -1 });
    res.json(fincas);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener fincas.', error: error.message });
  }
});

// GET /api/farms/:id
router.get('/:id', async (req, res) => {
  try {
    const finca = await Farm.findById(req.params.id)
      .populate('ownerId', 'firstName lastName email')
      .populate('members.userId', 'firstName lastName email');
    if (!finca) {
      return res.status(404).json({ mensaje: 'Finca no encontrada.' });
    }
    res.json(finca);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener finca.', error: error.message });
  }
});

// PUT /api/farms/:id
router.put('/:id', async (req, res) => {
  try {
    const finca = await Farm.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!finca) {
      return res.status(404).json({ mensaje: 'Finca no encontrada.' });
    }
    res.json(finca);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar finca.', error: error.message });
  }
});

// DELETE /api/farms/:id
router.delete('/:id', async (req, res) => {
  try {
    const finca = await Farm.findByIdAndDelete(req.params.id);
    if (!finca) {
      return res.status(404).json({ mensaje: 'Finca no encontrada.' });
    }
    res.json({ mensaje: 'Finca eliminada correctamente.' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar finca.', error: error.message });
  }
});

module.exports = router;
