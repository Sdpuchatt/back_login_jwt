// controllers/tareasController.js

const db = require('../db/database');

// GET /api/tareas
exports.obtenerTareas = (req, res) => {
  db.all('SELECT * FROM tareas', [], (err, filas) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Convertir 0/1 a true/false
    const tareas = filas.map(t => ({
      ...t,
      completada: !!t.completada
    }));

    res.json(tareas);
  });
};

// POST /api/tareas
exports.crearTarea = (req, res) => {
  const { descripcion } = req.body;

  if (!descripcion) {
    return res.status(400).json({ error: 'Descripción requerida' });
  }

  const query = 'INSERT INTO tareas (descripcion) VALUES (?)';
  db.run(query, [descripcion], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({ id: this.lastID, descripcion, completada: false });
  });
};

// PUT /api/tareas/:id
exports.actualizarTarea = (req, res) => {
  const id = req.params.id;
  const { descripcion, completada } = req.body;

  const query = `
    UPDATE tareas
    SET descripcion = COALESCE(?, descripcion),
        completada = COALESCE(?, completada)
    WHERE id = ?
  `;

  db.run(query, [descripcion, completada !== undefined ? (completada ? 1 : 0) : null, id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.json({ id: Number(id), descripcion, completada });
  });
};

// DELETE /api/tareas/:id
exports.eliminarTarea = (req, res) => {
  const id = req.params.id;

  db.run('DELETE FROM tareas WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.json({ mensaje: 'Tarea eliminada', id: Number(id) });
  });
};
