const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Tipos de concepto de nómina:
 * PERCEPCION: SUELDO_BASE, GRATIFICACION, DESPENSA
 * DEDUCCION:  ISR, SEGURO_SOCIAL
 */
const CONCEPT_TYPES = {
  PERCEPCION: 'PERCEPCION',
  DEDUCCION: 'DEDUCCION'
};

const CONCEPT_NAMES = {
  SUELDO_BASE:     'SUELDO_BASE',
  GRATIFICACION:   'GRATIFICACION',
  DESPENSA:        'DESPENSA',
  ISR:             'ISR',
  SEGURO_SOCIAL:   'SEGURO_SOCIAL'
};

const PayrollConcept = sequelize.define('PayrollConcept', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    // UNIQUE global: no pueden existir dos conceptos con el mismo nombre
    unique: true
  },
  type: {
    type: DataTypes.ENUM('PERCEPCION', 'DEDUCCION'),
    allowNull: false
  },
  amount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0.00,
    validate: { min: 0 }
  },
  position_id: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false
  }
}, {
  tableName: 'payroll_concepts',
  timestamps: true,
  indexes: [
    // UNIQUE en name (no duplicar conceptos)
    { unique: true, fields: ['name'] },
    // INDEX por puesto para búsquedas rápidas
    { fields: ['position_id'] }
  ]
});

PayrollConcept.CONCEPT_TYPES = CONCEPT_TYPES;
PayrollConcept.CONCEPT_NAMES = CONCEPT_NAMES;

module.exports = PayrollConcept;