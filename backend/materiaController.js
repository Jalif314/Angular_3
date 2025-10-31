const db = require('./db');

// Obtener todas las materias
exports.getAllMaterias = (req, res) => {
  const sql = 'SELECT id, nombre, carrera_id, turno_id, anio FROM materias';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error al obtener materias:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    return res.status(200).json(results);
  });
};

// Crear una nueva materia
exports.createMateria = (req, res) => {
  const { nombre, carrera_id, turno_id, anio } = req.body;

  if (!nombre || carrera_id == null || turno_id == null || anio == null) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios' });
  }

 
  const sql = 'INSERT INTO materias (nombre, carrera_id, turno_id, `año`) VALUES (?, ?, ?, ?)';
  db.query(sql, [nombre, carrera_id, turno_id, anio], (err, result) => {
    if (err) {
      console.error('Error al crear materia:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    return res.status(201).json({
      message: 'Materia creada correctamente',
      id: result.insertId
    });
  });
};

// Actualizar una materia
exports.updateMateria = (req, res) => {
  const { id } = req.params;
  const { nombre, carrera_id, turno_id, anio } = req.body;

  if (!nombre || carrera_id == null || turno_id == null || anio == null) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios' });
  }

 
  const sql = 'UPDATE materias SET nombre = ?, carrera_id = ?, turno_id = ?, `año` = ? WHERE id = ?';
  db.query(sql, [nombre, carrera_id, turno_id, anio, id], (err, result) => {
    if (err) {
      console.error('Error al actualizar materia:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Materia no encontrada' });
    }
    return res.status(200).json({ message: 'Materia actualizada correctamente' });
  });
};

// Eliminar una materia
exports.deleteMateria = (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM materias WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error('Error al eliminar materia:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Materia no encontrada' });
    }
    return res.status(200).json({ message: 'Materia eliminada correctamente' });
  });
};