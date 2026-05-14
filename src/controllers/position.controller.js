const { Position } = require('../models');

exports.getAll = async (req, res) => {

  const positions =
    await Position.findAll();

  res.json(positions);

};


exports.create = async (req, res) => {

  const position =
    await Position.create(req.body);

  res.status(201).json(position);

};