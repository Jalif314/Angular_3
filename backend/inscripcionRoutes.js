const express = require('express');
const router = express.Router();
const inscripcionController = require('./inscripcionController');

router.get('/', inscripcionController.getAllInscripciones);

module.exports = router;