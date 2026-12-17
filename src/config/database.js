const { Sequelize } = require('sequelize');

// Koneksi Sequelize ke MySQL
const sequelize = new Sequelize(
  process.env.DB_NAME || 'hemostock',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    dialect: 'mysql',
    logging: false,
    pool: { max: 5, min: 0, acquire: 15000, idle: 10000 },
    dialectOptions: process.env.DB_SSL === 'true' ? { ssl: { rejectUnauthorized: true } } : {},
  }
);

module.exports = sequelize;