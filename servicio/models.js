const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('programacionWeb', 'root', '576626Kroman', {
  host: '127.0.0.1',
  dialect: 'mysql',
});

// Definición del modelo Proyectos
const Proyecto = sequelize.define('Proyecto', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  grupo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  calificacion: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
}, {
  tableName: 'Proyectos',
  timestamps: false
});

module.exports = { sequelize, Proyecto };
