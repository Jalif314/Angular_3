// backend/turnoController.js
const db = require('./db');

// Obtener todos los turnos
exports.getAllTurnos = (req, res) => {
  const sql = 'SELECT id, nombre FROM turnos';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error al obtener turnos:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    return res.status(200).json(results);
  });
};

// Crear un nuevo turno
exports.createTurno = (req, res) => {
  const { nombre } = req.body;

  if (!nombre) {
    return res.status(400).json({ message: 'El nombre del turno es obligatorio' });
  }

  const sql = 'INSERT INTO turnos (nombre) VALUES (?)';
  db.query(sql, [nombre], (err, result) => {
    if (err) {
      console.error('Error al crear turno:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    return res.status(201).json({
      message: 'Turno creado correctamente',
      id: result.insertId
    });
  });
};

// Actualizar un turno
exports.updateTurno = (req, res) => {
  const { id } = req.params;
  const { nombre } = req.body;

  if (!nombre) {
    return res.status(400).json({ message: 'El nombre del turno es obligatorio' });
  }

  const sql = 'UPDATE turnos SET nombre = ? WHERE id = ?';
  db.query(sql, [nombre, id], (err, result) => {
    if (err) {
      console.error('Error al actualizar turno:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Turno no encontrado' });
    }
    return res.status(200).json({ message: 'Turno actualizado correctamente' });
  });
};

// Eliminar un turno
exports.deleteTurno = (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM turnos WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error('Error al eliminar turno:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Turno no encontrado' });
    }
    return res.status(200).json({ message: 'Turno eliminado correctamente' });
  });
};