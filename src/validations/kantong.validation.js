const { body } = require('express-validator');
const { isValidDate } = require('../utils/helpers');

const STATUS = ['Tersedia', 'Kedaluwarsa', 'Tidak Tersedia'];

const pilihan = (field, label) =>
  body(field)
    .notEmpty().withMessage(`${label} wajib diisi.`).bail()
    .isInt({ min: 1 }).withMessage(`${label} tidak valid.`)
    .toInt();

const kantong = [
  body('kode_kantong')
    .trim()
    .notEmpty().withMessage('Kode kantong wajib diisi.').bail()
    .isLength({ max: 50 }).withMessage('Kode kantong maksimal 50 karakter.'),
  pilihan('id_golongan', 'Golongan darah'),
  pilihan('id_lokasi', 'Lokasi penyimpanan'),
  pilihan('id_sumber', 'Sumber darah'),
  body('tanggal_kedaluwarsa')
    .trim()
    .notEmpty().withMessage('Tanggal kedaluwarsa wajib diisi.').bail()
    .custom((value) => isValidDate(value)).withMessage('Format tanggal tidak valid.'),
  body('status')
    .notEmpty().withMessage('Status wajib diisi.').bail()
    .isIn(STATUS).withMessage('Status tidak valid.'),

  body('foto_label')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 255 }).withMessage('Foto label maksimal 255 karakter.'),
];

module.exports = { kantong };