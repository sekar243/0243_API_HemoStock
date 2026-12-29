const { body } = require('express-validator');

const register = [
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
  body('password')
    .notEmpty().withMessage('Kata sandi wajib diisi.').bail()
    .isLength({ min: 8 }).withMessage('Kata sandi minimal 8 karakter.').bail()
    .custom((v) => /[A-Za-z]/.test(v) && /[0-9]/.test(v)).withMessage('Kata sandi harus berisi huruf dan angka.'),
  body('konfirmasi_password')
    .notEmpty().withMessage('Konfirmasi kata sandi wajib diisi.').bail()
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Konfirmasi kata sandi tidak sama.'),
];

const login = [
  body('username').trim().notEmpty().withMessage('Akun wajib diisi.'),
  body('password').notEmpty().withMessage('Kata sandi wajib diisi.'),
];

module.exports = { register, login };