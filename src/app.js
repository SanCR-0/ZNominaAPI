require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const sequelize = require('./config/database');

require('./models');

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(cookieParser());


// RUTAS
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/employees', require('./routes/employee.routes'));
app.use('/api/regions', require('./routes/region.routes'));
app.use('/api/positions', require('./routes/position.routes'));

// ROOT
app.get('/', (req, res) => {

  res.json({
    message: 'API Nomina funcionando'
  });

});


// DB
sequelize.sync({ alter: true })
  .then(() => {

    console.log('DB sincronizada');

  })
  .catch((err) => {

    console.log(err);

  });


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log(`Servidor en puerto ${PORT}`);

});