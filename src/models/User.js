const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

const ROLES = {
  ADMIN: 'ADMIN',
  VIEWER: 'VIEWER',
  EDITOR: 'EDITOR'
};

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true
  },
  username: {
    type: DataTypes.STRING(60),
    allowNull: false,
    unique: true,
    validate: {
      len: [3, 60],
      // solo letras, números, guion bajo
      is: /^[a-zA-Z0-9_]+$/
    }
  },
  email: {
    type: DataTypes.STRING(150),
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  password_hash: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  role: {
    type: DataTypes.ENUM('ADMIN', 'EDITOR', 'VIEWER'),
    allowNull: false,
    defaultValue: 'VIEWER'
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  employee_id: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: true,
    unique: true
  },
  region_id: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: true,
    comment: 'Región a la que pertenece el usuario - restringe sus operaciones'
  },
  last_login: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'users',
  timestamps: true,
  indexes: [
    { unique: true, fields: ['username'] },
    { unique: true, fields: ['email'] },
    { fields: ['region_id'] },
    { fields: ['role'] }
  ]
});

// Hook: encriptar contraseña antes de crear
User.beforeCreate(async (user) => {
  const rounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
  user.password_hash = await bcrypt.hash(user.password_hash, rounds);
});

// Hook: encriptar contraseña si se modifica
User.beforeUpdate(async (user) => {
  if (user.changed('password_hash')) {
    const rounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    user.password_hash = await bcrypt.hash(user.password_hash, rounds);
  }
});

// Método de instancia para comparar contraseña
User.prototype.comparePassword = async function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password_hash);
};

// Método para retornar usuario sin datos sensibles
User.prototype.toSafeJSON = function () {
  const { password_hash, ...safe } = this.toJSON();
  return safe;
};

User.ROLES = ROLES;

module.exports = User;