const ApiError = require('../utils/ApiError');
const { MSG } = require('../utils/helpers');

function notFound(req, res) {
  res.status(404).json({ message: 'Endpoint tidak ditemukan.' });
}

function errorHandler(err, req, res, next) {
  if (err instanceof ApiError) {
    return res.status(err.status).json({ message: err.message, errors: err.errors });
  }
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Format data yang dikirim tidak valid.' });
  }

  if (err && err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ message: 'Data sudah terdaftar.' });
  }

  if (err && err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(409).json({ message: MSG.masihDipakai });
  }
  console.error(err);
  return res.status(500).json({ message: MSG.serverError });
}

module.exports = { notFound, errorHandler };