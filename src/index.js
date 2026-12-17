require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const sequelize = require('./config/database');
const { notFound, errorHandler } = require('./middlewares/error.middleware');

const PORT = process.env.PORT || 3000;

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.use('/api/v1', require('./routes/v1'));

app.use(notFound);
app.use(errorHandler);

sequelize
  .authenticate()
  .then(() => {
    console.log('Database terhubung.');
    app.listen(PORT, () => console.log(`HemoStock API berjalan di port ${PORT}`));
  })
  .catch((e) => {
    console.error('Tidak dapat terhubung ke database:', e.message);
    process.exit(1);
  });