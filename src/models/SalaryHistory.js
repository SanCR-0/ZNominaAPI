const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SalaryHistory = sequelize.define('SalaryHistory', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true
  },
  position_id: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false
  },
  old_salary: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  new_salary: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  changed_by: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: true,
    comment: 'user_id que realizó el cambio'
  },
  reason: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  changed_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'salary_history',
  timestamps: false,
  indexes: [
    { fields: ['position_id'] },
    { fields: ['changed_at'] }
  ]
});

module.exports = SalaryHistory;