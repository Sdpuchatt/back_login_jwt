// index.js

const express = require('express');
const app = express();

const saludoRoutes = require('./routes/saludo');
const tareasRoutes = require('./routes/tareas');
const usuariosRoutes = require('./routes/usuarios');
const auth = require('./middleware/auth');

const PORT = 3001;

app.use(express.json());

app.use('/api/saludo', saludoRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/tareas', auth, tareasRoutes); // rutas protegidas con JWT

app.get('/', (req, res) => {
  res.json({ mensaje: '¡Hola mundo desde Express!' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
