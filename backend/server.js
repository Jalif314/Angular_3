const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// ✅ Importar TODAS las rutas UNA SOLA VEZ, al inicio
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const materiaRoutes = require('./materiaRoutes');
const turnoRoutes = require('./turnoRoutes');
const inscripcionRoutes = require('./inscripcionRoutes');

dotenv.config();
const app = express();
const PORT = 3000;

app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('¡Hola, corriendo desde el backend!');
});


app.use('/api/auth', authRoutes);
app.use('/api/usuarios', userRoutes);
app.use('/api/materias', materiaRoutes);
app.use('/api/turnos', turnoRoutes);
app.use('/api/inscripciones', inscripcionRoutes);

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});