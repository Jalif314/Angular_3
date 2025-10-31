// backend/turnoRoutes.js
const express = require('express');
const router = express.Router();
const turnoController = require('./turnoController');

router.get('/', turnoController.getAllTurnos);
router.post('/', turnoController.createTurno);
router.put('/:id', turnoController.updateTurno);
router.delete('/:id', turnoController.deleteTurno);

module.exports = router;