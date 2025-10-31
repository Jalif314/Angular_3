// backend/inscripcionController.js
const db = require('./db');

// Obtener todas las inscripciones
exports.getAllInscripciones = (req, res) => {
  const sql = `
    SELECT 
      id, alumno_id, materia_id, DATE(fecha_inscripcion) AS fecha_inscripcion, estado FROM inscripciones`;
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error al obtener inscripciones:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    return res.status(200).json(results);
  });
};