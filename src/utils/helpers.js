const { Op } = require('sequelize');
const ApiError = require('./ApiError');

const MSG = {
  validasi: 'Periksa kembali data yang diisi.',
  sesiBerakhir: 'Sesi Anda telah berakhir. Silakan login kembali.',
  tidakAdaIzin: 'Anda tidak memiliki izin untuk mengakses fitur ini.',
  tidakDitemukan: 'Data tidak ditemukan.',
  masihDipakai: 'Data tidak dapat dihapus karena masih digunakan oleh data kantong darah.',
  berhasilSimpan: 'Data berhasil disimpan.',
  berhasilUbah: 'Data berhasil diubah.',
  berhasilHapus: 'Data berhasil dihapus.',
  adminTerakhir: 'Sistem harus memiliki sedikitnya satu akun Admin.',
  akunDipakai: 'Akun sudah digunakan. Gunakan akun lain.',
  akunSendiri: 'Akun yang sedang digunakan tidak dapat dihapus.',
  loginSalah: 'Akun atau kata sandi salah.',
  loginKosong: 'Akun dan kata sandi wajib diisi.',
  serverError: 'Terjadi gangguan pada server. Silakan coba beberapa saat lagi.',
};

// Membungkus handler async agar error diteruskan ke middleware error
const catchAsync = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

function today() {
  return new Date().toLocaleDateString('en-CA', { timeZone: process.env.APP_TIMEZONE || 'Asia/Jakarta' });
}

function addDays(isoDate, n) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

function isValidDate(text) {
  if (typeof text !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [y, m, d] = text.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function parseId(value) {
  const n = Number(value);
  if (!Number.isInteger(n) || n <= 0) throw new ApiError(404, MSG.tidakDitemukan);
  return n;
}

function toId(value) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
}

function isBlank(value) {
  return value === undefined || value === null || String(value).trim() === '';
}

function likeContains(keyword) {
  return { [Op.like]: `%${String(keyword).trim().replace(/[\\%_]/g, (c) => `\\${c}`)}%` };
}

module.exports = {
  MSG,
  catchAsync,
  today,
  addDays,
  isValidDate,
  parseId,
  toId,
  isBlank,
  likeContains,
};