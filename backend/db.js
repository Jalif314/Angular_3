// backend/db.js
const mysql = require('mysql2');
require('dotenv').config(); // permite usar variables del archivo .env

// Crear conexión a MySQL
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'instituto_beltran'
});

// Intentar conectar
connection.connect((err) => {
  if (err) {
    console.error(' Error al conectar con MySQL:', err);
  } else {
    console.log(' Conexión exitosa a MySQL');
  }
});

module.exports = connection;
