const Joi = require('joi');
const { pesan } = require('./messages');

const MIN_PASSWORD = 8;

const register = Joi.object({
  nama: Joi.string().trim().max(100).required().messages(pesan('Nama')),
  username: Joi.string().trim().max(50).required().messages(pesan('Akun')),
  password: Joi.string().min(MIN_PASSWORD).required().messages(pesan('Kata sandi')),
  konfirmasi_password: Joi.string()
    .valid(Joi.ref('password'))
    .required()
    .messages({ ...pesan('Konfirmasi kata sandi'), 'any.only': 'Konfirmasi kata sandi tidak sama.' }),
});

const login = Joi.object({
  username: Joi.string().trim().required().messages(pesan('Akun')),
  password: Joi.string().required().messages(pesan('Kata sandi')),
});

module.exports = { register, login };