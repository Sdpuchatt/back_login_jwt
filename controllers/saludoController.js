// controllers/saludoController.js

exports.obtenerSaludo = (req, res) => {
  res.json({ mensaje: 'Hola desde el controlador de saludo' });
};
