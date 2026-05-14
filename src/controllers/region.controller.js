const { Region } = require('../models');

exports.create = async (req, res) => {

  try {

    const region =
      await Region.create(req.body);

    res.status(201).json(region);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


exports.getAll = async (req, res) => {

  try {

    const regions =
      await Region.findAll();

    res.json(regions);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};