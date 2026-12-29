const { body } = require('express-validator');

const ROLES = ['Admin', 'Petugas'];

const dasar = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama wajib diisi.').bail()
        .isLength({ min: 3 }).withMessage('Nama minimal 3 karakter.').bail()
    .isLength({ max: 100 }).withMessage('Nama maksimal 100 karakter.').bail()
    .custom((v) => /\p{L}/u.test(v)).withMessage('Nama harus mengandung minimal satu huruf.'),
  body('username')
    .trim()
    .notEmpty().withMessage('Akun wajib diisi.').bail()
    .isLength({ max: 50 }).withMessage('Akun maksimal 50 karakter.').bail()
    .isLength({ min: 4 }).withMessage('Akun minimal 4 karakter.').bail()
    .matches(/^\S+$/).withMessage('Akun tidak boleh mengandung spasi.').bail()
    .matches(/[A-Za-z]/).withMessage('Akun harus mengandung minimal satu huruf.'),
  body('role')
    .notEmpty().withMessage('Role wajib diisi.').bail()
    .isIn(ROLES).withMessage('Role tidak valid.'),
];

const create = [
  ...dasar,
  body('password')
    .notEmpty().withMessage('Kata sandi wajib diisi.').bail()
    .isLength({ min: 8 }).withMessage('Kata sandi minimal 8 karakter.'),
];

const update = [
  ...dasar,
  body('password')
    .optional({ values: 'falsy' })
    .isLength({ min: 8 }).withMessage('Kata sandi minimal 8 karakter.'),
];

module.exports = { create, update };