const Employee = require('./Employee');
const PayrollConcept = require('./PayrollConcept');
const Permission = require('./Permission');
const Position = require('./Position');
const Region = require('./Region');
const SalaryHistory = require('./SalaryHistory');
const User = require('./User');


// REGION -> EMPLOYEES
Region.hasMany(Employee, {
  foreignKey: 'region_id'
});

Employee.belongsTo(Region, {
  foreignKey: 'region_id'
});


// POSITION -> EMPLOYEES
Position.hasMany(Employee, {
  foreignKey: 'position_id'
});

Employee.belongsTo(Position, {
  foreignKey: 'position_id'
});


// POSITION -> PAYROLL CONCEPTS
Position.hasMany(PayrollConcept, {
  foreignKey: 'position_id'
});

PayrollConcept.belongsTo(Position, {
  foreignKey: 'position_id'
});


// USER -> PERMISSIONS
User.hasMany(Permission, {
  foreignKey: 'user_id'
});

Permission.belongsTo(User, {
  foreignKey: 'user_id'
});


// EMPLOYEE -> USER
Employee.hasOne(User, {
  foreignKey: 'employee_id'
});

User.belongsTo(Employee, {
  foreignKey: 'employee_id'
});


// REGION -> USER
Region.hasMany(User, {
  foreignKey: 'region_id'
});

User.belongsTo(Region, {
  foreignKey: 'region_id'
});


// POSITION -> SALARY HISTORY
Position.hasMany(SalaryHistory, {
  foreignKey: 'position_id'
});

SalaryHistory.belongsTo(Position, {
  foreignKey: 'position_id'
});


module.exports = {
  Employee,
  PayrollConcept,
  Permission,
  Position,
  Region,
  SalaryHistory,
  User
};