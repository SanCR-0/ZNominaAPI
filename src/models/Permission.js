const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MODULES = {
  EMPLOYEES:        'EMPLOYEES',
  POSITIONS:        'POSITIONS',
  PAYROLL_CONCEPTS: 'PAYROLL_CONCEPTS',
  REPORTS:          'REPORTS',
  USERS:            'USERS',
  REGIONS:          'REGIONS'
};

const Permission = sequelize.define('Permission', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false
  },
  module: {
    type: DataTypes.ENUM(
      'EMPLOYEES', 'POSITIONS', 'PAYROLL_CONCEPTS',
      'REPORTS', 'USERS', 'REGIONS'
    ),
    allowNull: false
  },
  can_read: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  can_write: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  can_delete: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'permissions',
  timestamps: true,
  indexes: [
    // Índice compuesto único: un registro por usuario+módulo
    { unique: true, fields: ['user_id', 'module'], name: 'idx_user_module' },
    { fields: ['user_id'] }
  ]
});

Permission.MODULES = MODULES;

module.exports = Permission;