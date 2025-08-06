
const express = require('express');
const bodyParser = require('body-parser');
const { sequelize, Proyecto } = require('./models');
const app = express();
const port = 3001;
const cors = require('cors');
app.use(cors());
app.use(bodyParser.json());

sequelize.sync().then(() => {
  console.log('Conectado a MySQL y modelo sincronizado');
});

app.get('/proyectos', async (req, res) => {
  try {
    const proyectos = await Proyecto.findAll();
    res.json(proyectos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/proyectos', async (req, res) => {
  try {
    const { grupo, titulo, calificacion } = req.body;
    const proyecto = await Proyecto.create({ grupo, titulo, calificacion });
    res.json(proyecto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get('/proyectos/:id', async (req, res) => {
  try {
    const proyecto = await Proyecto.findByPk(req.params.id);
    if (!proyecto) return res.status(404).json({ error: 'No encontrado' });
    res.json(proyecto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/proyectos/:id', async (req, res) => {
  try {
    const { grupo, titulo, calificacion } = req.body;
    const proyecto = await Proyecto.findByPk(req.params.id);
    if (!proyecto) return res.status(404).json({ error: 'No encontrado' });
    await proyecto.update({ grupo, titulo, calificacion });
    res.json(proyecto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/proyectos/:id', async (req, res) => {
  try {
    const proyecto = await Proyecto.findByPk(req.params.id);
    if (!proyecto) return res.status(404).json({ error: 'No encontrado' });
    await proyecto.destroy();
    res.json({ eliminado: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Servicio escuchando en puerto ${port}`);
});
