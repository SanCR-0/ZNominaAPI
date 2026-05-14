const jwt = require('jsonwebtoken');

const { User } = require('../models');

exports.signup = async (req, res) => {

  try {

    const user = await User.create({

      username: req.body.username,
      email: req.body.email,
      password_hash: req.body.password,
      role: req.body.role,
      region_id: req.body.region_id

    });

    res.status(201).json(
      user.toSafeJSON()
    );

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


exports.login = async (req, res) => {

  try {

    const user = await User.findOne({
      where: {
        email: req.body.email
      }
    });

    if (!user) {

      return res.status(401).json({
        message: 'Usuario no encontrado'
      });

    }

    const validPassword =
      await user.comparePassword(
        req.body.password
      );

    if (!validPassword) {

      return res.status(401).json({
        message: 'Password incorrecto'
      });

    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1h'
      }
    );

    res.json({
      token,
      user: user.toSafeJSON()
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};