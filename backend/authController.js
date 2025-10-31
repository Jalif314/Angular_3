// backend/authController.js
const db = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// authController.js
const SECRET_KEY = process.env.JWT_SECRET || 'fallback-secreto';

// Registro
exports.register = (req, res) => {
  const { nombre, email, password, dni, rol } = req.body;

  if (!nombre || !email || !password || !dni || !rol) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios' });
  }

  db.query('SELECT * FROM usuarios WHERE email = ?', [email], (err, result) => {
    if (err) return res.status(500).json({ message: 'Error del servidor' });
    if (result.length > 0) {
      return res.status(400).json({ message: 'El usuario ya está registrado' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const sql = 'INSERT INTO usuarios (nombre, email, password, dni, rol, created_at) VALUES (?, ?, ?, ?, ?, NOW())';
    db.query(sql, [nombre, email, hashedPassword, dni, rol], (err) => {
      if (err) return res.status(500).json({ message: 'Error al registrar usuario' });
      return res.status(201).json({ message: 'Usuario registrado correctamente' });
    });
  });
};

// Login
exports.login = (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({ message: 'Debe ingresar usuario y contraseña' });
  }

  const sql = 'SELECT * FROM usuarios WHERE email = ? OR nombre = ?';
  db.query(sql, [usuario, usuario], (err, result) => {
    if (err) return res.status(500).json({ message: 'Error del servidor' });
    if (result.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    const user = result[0];
    const passwordValida = bcrypt.compareSync(password, user.password);

    if (!passwordValida) {
      return res.status(401).json({ message: 'Contraseña incorrecta' });
    }

    const token = jwt.sign(
      { id: user.id, nombre: user.nombre, rol: user.rol },
      SECRET_KEY,
      { expiresIn: '2h' }
    );

    return res.status(200).json({
      message: 'Inicio de sesión exitoso',
      token,
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol,
      },
    });
  });
};

// Recuperar contraseña (solo verifica que el email exista)
exports.forgotPassword = (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'El email es obligatorio' });
  }

  const sql = 'SELECT * FROM usuarios WHERE email = ?';
  db.query(sql, [email], (err, result) => {
    if (err) {
      console.error('Error en forgotPassword:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }

    if (result.length === 0) {
      // Importante: no decimos "email no existe" por seguridad
      return res.status(200).json({ message: 'Si el email existe, recibirás un enlace para restablecer tu contraseña.' });
    }

    // Aquí normalmente generarías un token de restablecimiento y enviarías un email
    // Pero como no tienes mailer listo, solo respondemos OK
    console.log(`[DEBUG] Usuario con email ${email} solicitó recuperar contraseña.`);
    return res.status(200).json({ 
      message: 'Si el email existe, recibirás un enlace para restablecer tu contraseña.' 
    });
  });
};

// Restablecer contraseña (placeholder – en el futuro usaría un token)
exports.resetPassword = (req, res) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) {
    return res.status(400).json({ message: 'Email y nueva contraseña son obligatorios' });
  }

  // En producción, aquí verificarías un token de restablecimiento
  // Pero para pruebas simples, permitimos cambiar la contraseña si el email existe

  const hashedPassword = bcrypt.hashSync(newPassword, 10);
  const sql = 'UPDATE usuarios SET password = ? WHERE email = ?';
  db.query(sql, [hashedPassword, email], (err, result) => {
    if (err) {
      console.error('Error al restablecer contraseña:', err);
      return res.status(500).json({ message: 'Error del servidor' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    return res.status(200).json({ message: 'Contraseña actualizada correctamente' });
  });
};