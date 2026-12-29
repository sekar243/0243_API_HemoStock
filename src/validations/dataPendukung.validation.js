const { body } = require('express-validator');

const golongan = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama golongan wajib diisi.').bail()
    .customSanitizer((v) => String(v).toUpperCase())
    .isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'])
    .withMessage('Golongan darah harus A+, A-, B+, B-, AB+, AB-, O+, atau O-.'),
];

const lokasi = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama lokasi wajib diisi.').bail()
    .isLength({ max: 100 }).withMessage('Nama lokasi maksimal 100 karakter.').bail()
    .matches(/[A-Za-z]/).withMessage('Nama lokasi tidak boleh hanya berisi angka.'),
  body('keterangan').optional({ values: 'falsy' }).trim(),
];

const sumber = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama sumber wajib diisi.').bail()
    .isLength({ max: 100 }).withMessage('Nama sumber maksimal 100 karakter.').bail()
    .matches(/[A-Za-z]/).withMessage('Nama sumber tidak boleh hanya berisi angka.'),
  body('alamat').trim().notEmpty().withMessage('Alamat wajib diisi.').bail()
  .matches(/[A-Za-z]/).withMessage('Alamat tidak boleh hanya berisi angka.'),
  body('kontak')
    .trim()
    .notEmpty().withMessage('Kontak wajib diisi.').bail()
    .matches(/^[0-9]+$/).withMessage('Kontak hanya boleh berisi angka.').bail()
    .isLength({ max: 30 }).withMessage('Kontak maksimal 30 karakter.'),
];

module.exports = { golongan, lokasi, sumber };