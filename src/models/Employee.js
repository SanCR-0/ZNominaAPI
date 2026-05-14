const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Employee = sequelize.define('Employee', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true
  },
  first_name: {
    type: DataTypes.STRING(80),
    allowNull: false
  },
  last_name: {
    type: DataTypes.STRING(80),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(150),
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  hire_date: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  region_id: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false
  },
  position_id: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: true
  }
}, {
  tableName: 'employees',
  timestamps: true,
  // paranoid: true habilita soft delete con deleted_at
  paranoid: true,
  indexes: [
    { unique: true, fields: ['email'] },
    { fields: ['region_id'] },
    { fields: ['position_id'] },
    // índice en deleted_at para filtrar activos eficientemente
    //{ fields: ['deleted_at'] }
  ]
});

module.exports = Employee;