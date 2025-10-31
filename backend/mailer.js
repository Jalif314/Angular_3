// backend/mailer.js
const nodemailer = require('nodemailer');
require('dotenv').config(); // Cargar variables del .env

// Transportador para enviar emails (usando Gmail como ejemplo)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Tu correo
    pass: process.env.EMAIL_PASS  // Contraseña o app password
  }
});

// Función para enviar email genérico
exports.sendMail = async (to, subject, html) => {
  try {
    await transporter.sendMail({
      from: `"Instituto Beltrán" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    });
   console.log(` Email enviado correctamente a ${to}`);
  } catch (error) {
    console.error(' Error al enviar email:', error);
  }
};
