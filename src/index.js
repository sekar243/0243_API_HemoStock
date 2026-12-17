require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { sequelize } = require('./models');
const routes = require('./routes/v1');
const { notFound, errorHandler } = require('./middlewares/error.middleware');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.status(200).json({
      status: 'UP',
      message: 'Server and Database are running smoothly',
      timestamp: new Date().toISOString(),
      database: 'Connected',
    });
  } catch (error) {
    res.status(503).json({
      status: 'DOWN',
      message: 'Database connection failed',
      timestamp: new Date().toISOString(),
      error: error.message,
    });
  }
});

app.use('/api/v1', routes);

app.use(notFound);
app.use(errorHandler);

async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log('Database terhubung.');
  } catch (error) {
    console.error('Tidak dapat terhubung ke database:', error.message);
    process.exit(1);
  }
}

const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`HemoStock API berjalan di port ${PORT}`));
});