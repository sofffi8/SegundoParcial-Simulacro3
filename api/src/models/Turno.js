import { DataTypes } from 'sequelize';
import db from '../config/db.js';

const Turno = db.define('Turno', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  mascota: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  especie: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  propietario: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  veterinario: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  hora: {
    type: DataTypes.STRING(20),
    allowNull: false,
  },
  motivo: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
}, {
  tableName: 'turnos',
  timestamps: true
});

export default Turno;