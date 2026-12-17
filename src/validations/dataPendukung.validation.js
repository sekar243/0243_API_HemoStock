const { body } = require('express-validator');

const golongan = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama golongan wajib diisi.').bail()
    .isLength({ max: 5 }).withMessage('Nama golongan maksimal 5 karakter.'),
];

const lokasi = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama lokasi wajib diisi.').bail()
    .isLength({ max: 100 }).withMessage('Nama lokasi maksimal 100 karakter.'),
  body('keterangan').optional({ values: 'falsy' }).trim(),
];

const sumber = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama sumber wajib diisi.').bail()
    .isLength({ max: 100 }).withMessage('Nama sumber maksimal 100 karakter.'),
  body('alamat').trim().notEmpty().withMessage('Alamat wajib diisi.'),
  body('kontak')
    .trim()
    .notEmpty().withMessage('Kontak wajib diisi.').bail()
    .isLength({ max: 30 }).withMessage('Kontak maksimal 30 karakter.'),
];

module.exports = { golongan, lokasi, sumber };