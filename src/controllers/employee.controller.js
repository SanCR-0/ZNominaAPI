const { Employee } = require('../models');


exports.getAll = async (req, res) => {

  try {

    const employees =
      await Employee.findAll();

    res.json(employees);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


exports.create = async (req, res) => {

  try {

    const employee =
      await Employee.create(req.body);

    res.status(201).json(employee);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


exports.update = async (req, res) => {

  try {

    const employee =
      await Employee.findByPk(req.params.id);

    if (!employee) {

      return res.status(404).json({
        message: 'Empleado no encontrado'
      });

    }

    await employee.update(req.body);

    res.json(employee);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


exports.remove = async (req, res) => {

  try {

    const employee =
      await Employee.findByPk(req.params.id);

    if (!employee) {

      return res.status(404).json({
        message: 'Empleado no encontrado'
      });

    }

    await employee.destroy();

    res.json({
      message: 'Empleado eliminado'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


exports.restore = async (req, res) => {

  try {

    const employee =
      await Employee.findByPk(
        req.params.id,
        {
          paranoid: false
        }
      );

    if (!employee) {

      return res.status(404).json({
        message: 'Empleado no encontrado'
      });

    }

    await employee.restore();

    res.json({
      message: 'Empleado restaurado'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};