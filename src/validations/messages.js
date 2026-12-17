const pesan = (label) => ({
  'any.required': `${label} wajib diisi.`,
  'string.base': `${label} wajib diisi.`,
  'string.empty': `${label} wajib diisi.`,
  'string.max': `${label} maksimal {#limit} karakter.`,
  'string.min': `${label} minimal {#limit} karakter.`,
  'number.base': `${label} wajib diisi.`,
  'number.integer': `${label} tidak valid.`,
  'number.positive': `${label} tidak valid.`,
  'number.unsafe': `${label} tidak valid.`,
  'any.only': `${label} tidak valid.`,
});

module.exports = { pesan };