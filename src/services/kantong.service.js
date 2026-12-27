const { Op } = require('sequelize');
const { KantongDarah, GolonganDarah, LokasiPenyimpanan, SumberDarah, Pengguna } = require('../models');
const ApiError = require('../utils/ApiError');
const { MSG, today, isBlank, toId, likeContains } = require('../utils/helpers');

const include = [
  { model: GolonganDarah, as: 'golongan', attributes: ['nama_golongan'] },
  { model: LokasiPenyimpanan, as: 'lokasi', attributes: ['nama_lokasi'] },
  { model: SumberDarah, as: 'sumber', attributes: ['nama_sumber'] },
  { model: Pengguna, as: 'pencatat', attributes: ['nama'] },
];

function toDto(k) {
  return {
    id_kantong: k.id_kantong,
    kode_kantong: k.kode_kantong,
    id_golongan: k.id_golongan,
    nama_golongan: k.golongan.nama_golongan,
    id_lokasi: k.id_lokasi,
    nama_lokasi: k.lokasi.nama_lokasi,
    id_sumber: k.id_sumber,
    nama_sumber: k.sumber.nama_sumber,
    id_pengguna: k.id_pengguna,
    nama_pencatat: k.pencatat.nama,
    tanggal_kedaluwarsa: k.tanggal_kedaluwarsa,
    status: k.tanggal_kedaluwarsa < today() ? 'Kedaluwarsa' : k.status,
    foto_label: k.foto_label,
  };
}

async function findOrFail(id) {
  const row = await KantongDarah.findByPk(id, { include });
  if (!row) throw new ApiError(404, MSG.tidakDitemukan);
  return row;
}

async function list({ q, id_golongan, id_lokasi }) {
  const where = {};
  if (!isBlank(q)) where.kode_kantong = likeContains(q);
  if (!isBlank(id_golongan)) where.id_golongan = toId(id_golongan) || 0;
  if (!isBlank(id_lokasi)) where.id_lokasi = toId(id_lokasi) || 0;

  const rows = await KantongDarah.findAll({
    where,
    include,
    order: [
      ['tanggal_kedaluwarsa', 'ASC'],
      ['kode_kantong', 'ASC'],
    ],
  });
  return rows.map(toDto);
}

async function get(id) {
  return toDto(await findOrFail(id));
}

async function assertValid(body, currentId) {
  const errors = {};

  const dupe = await KantongDarah.findOne({
    where: { kode_kantong: body.kode_kantong, id_kantong: { [Op.ne]: currentId || 0 } },
  });
  if (dupe) errors.kode_kantong = 'Kode kantong sudah terdaftar.';

  const refs = [
    ['id_golongan', 'Golongan darah', GolonganDarah],
    ['id_lokasi', 'Lokasi penyimpanan', LokasiPenyimpanan],
    ['id_sumber', 'Sumber darah', SumberDarah],
  ];
  for (const [key, label, model] of refs) {
    if (!(await model.findByPk(body[key]))) errors[key] = `${label} tidak valid.`;
  }

  if (Object.keys(errors).length > 0) throw new ApiError(422, MSG.validasi, errors);
}

const toValues = (body) => ({
  kode_kantong: body.kode_kantong,
  id_golongan: body.id_golongan,
  id_lokasi: body.id_lokasi,
  id_sumber: body.id_sumber,
  tanggal_kedaluwarsa: body.tanggal_kedaluwarsa,
  status: body.status,
  foto_label: isBlank(body.foto_label) ? null : body.foto_label,
});

async function create(body, userId) {
  await assertValid(body, null);
  const row = await KantongDarah.create({ ...toValues(body), id_pengguna: userId });
  return get(row.id_kantong);
}

async function update(id, body) {
  const row = await findOrFail(id);
  await assertValid(body, id);

  const statusAwal = row.tanggal_kedaluwarsa < today() ? 'Kedaluwarsa' : row.status;
  if (statusAwal !== 'Tersedia') {
    const errors = {};
    if (body.status === 'Tersedia') {
      errors.status = 'Kantong yang sudah Kedaluwarsa atau Tidak Tersedia tidak dapat diubah menjadi Tersedia.';
    }
    if (row.tanggal_kedaluwarsa < today() && body.tanggal_kedaluwarsa >= today()) {
      errors.tanggal_kedaluwarsa = 'Kantong yang sudah kedaluwarsa tidak dapat diberi tanggal yang belum lewat.';
    }
    if (Object.keys(errors).length > 0) throw new ApiError(422, MSG.validasi, errors);
  }

  await row.update(toValues(body));
  return get(id);
}

async function remove(id) {
  const row = await findOrFail(id);
  await row.destroy();
}

module.exports = { list, get, create, update, remove };