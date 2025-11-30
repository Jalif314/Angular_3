// backend/userController.js
const db = require('./db');
const bcrypt = require('bcryptjs');

// Obtener todos los usuarios

exports.getAllUsers = (req, res) => {
  console.log('➡️ GET /api/usuarios - Obteniendo todos los usuarios...');
  const sql = 'SELECT id, nombre, email, dni, rol FROM usuarios';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error al obtener usuarios:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    console.log(` Usuarios obtenidos: ${results.length}`);
    return res.status(200).json(results);
  });
};

// Obtener un usuario por ID
exports.getUserById = (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT id, nombre, email, dni, rol FROM usuarios WHERE id = ?';
  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error('Error al obtener usuario:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    return res.status(200).json(results[0]);
  });
};

// Crear un nuevo usuario
exports.createUser = (req, res) => {
  const { nombre, email, password, dni, rol = 1 } = req.body;

  // Validación básica
  if (!nombre || !email || !password || !dni || !rol) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios' });
  }

  // Verificar si el email ya existe
  const checkEmailSql = 'SELECT id FROM usuarios WHERE email = ?';
  db.query(checkEmailSql, [email], (err, results) => {
    if (err) {
      console.error('Error al verificar email:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }

    if (results.length > 0) {
      return res.status(400).json({ message: 'El email ya está registrado' });
    }

    // Hashear la contraseña
    const hashedPassword = bcrypt.hashSync(password, 10);
    const insertSql = 'INSERT INTO usuarios (nombre, email, password, dni, rol, created_at) VALUES (?, ?, ?, ?, ?, NOW())';
    
    db.query(insertSql, [nombre, email, hashedPassword, dni, rol], (err, result) => {
      if (err) {
        console.error('Error al crear usuario:', err);
        return res.status(500).json({ message: 'Error del servidor' });
      }
      return res.status(201).json({ 
        message: 'Usuario creado correctamente',
        id: result.insertId
      });
    });
  });
};

// Actualizar un usuario
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { nombre, email, dni, rol } = req.body;

  // Validación básica
  if (!nombre || !email || !dni || !rol) {
    return res.status(400).json({ message: 'Los campos nombre, email, dni y rol son obligatorios' });
  }

  // Verificar si el email ya existe en otro usuario
  const checkEmailSql = 'SELECT id FROM usuarios WHERE email = ? AND id != ?';
  db.query(checkEmailSql, [email, id], (err, results) => {
    if (err) {
      console.error('Error al verificar email:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }

    if (results.length > 0) {
      return res.status(400).json({ message: 'El email ya está registrado por otro usuario' });
    }

    // Actualizar usuario
    const updateSql = 'UPDATE usuarios SET nombre = ?, email = ?, dni = ?, rol = ? WHERE id = ?';
    db.query(updateSql, [nombre, email, dni, rol, id], (err, result) => {
      if (err) {
        console.error('Error al actualizar usuario:', err);
        return res.status(500).json({ message: 'Error del servidor' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
      }
      return res.status(200).json({
        id: parseInt(id),
        nombre,
        email,
        dni,
        rol
      });
    });
  });
};

// Eliminar un usuario
exports.deleteUser = (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM usuarios WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error('Error al eliminar usuario:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    return res.status(200).json({ message: 'Usuario eliminado correctamente' });
  });
};