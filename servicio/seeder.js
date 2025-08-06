const { sequelize, Proyecto } = require('./models');

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log('Tabla Proyectos lista');
    await Proyecto.bulkCreate([
      { grupo: 'Grupo A', titulo: 'Proyecto Uno', calificacion: 8.5 },
      { grupo: 'Grupo B', titulo: 'Proyecto Dos', calificacion: 9.0 },
      { grupo: 'Grupo C', titulo: 'Proyecto Tres', calificacion: 7.8 }
    ]);
    console.log('Datos iniciales insertados');
    await sequelize.close();
  } catch (err) {
    console.error('Error en seeder:', err);
  }
}

seed();
