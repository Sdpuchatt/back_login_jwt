// controllers/usuariosController.js

const db = require('../db/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'mi_clave_secreta'; // ⚠️ En producción usar variable de entorno

exports.registrar = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) return res.status(400).json({ error: 'Email y contraseña requeridos' });

  const hash = bcrypt.hashSync(password, 10);

  const query = 'INSERT INTO usuarios (email, password) VALUES (?, ?)';

  db.run(query, [email, hash], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(400).json({ error: 'El usuario ya existe' });
      }
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({ mensaje: 'Usuario registrado con éxito', id: this.lastID });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  const query = 'SELECT * FROM usuarios WHERE email = ?';

  db.get(query, [email], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(401).json({ error: 'Usuario no encontrado' });

    const match = bcrypt.compareSync(password, user.password);
    if (!match) return res.status(401).json({ error: 'Contraseña incorrecta' });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '2h' });

    res.json({ mensaje: 'Login exitoso', token });
  });
};
