const { Op } = require('sequelize');
const { GolonganDarah, LokasiPenyimpanan, SumberDarah, KantongDarah } = require('../models');
const ApiError = require('../utils/ApiError');
const { MSG, isBlank, likeContains } = require('../utils/helpers');

const teks = (v) => (isBlank(v) ? null : String(v).trim());

const KONFIG = {
  golongan: {
    model: GolonganDarah,
    pk: 'id_golongan',
    kolomNama: 'nama_golongan',
    label: 'golongan',
    toDto: (r) => ({ id: r.id_golongan, nama: r.nama_golongan }),
    toValues: (b) => ({ nama_golongan: b.nama }),
  },
  lokasi: {
    model: LokasiPenyimpanan,
    pk: 'id_lokasi',
    kolomNama: 'nama_lokasi',
    label: 'lokasi',
    toDto: (r) => ({ id: r.id_lokasi, nama: r.nama_lokasi, keterangan: r.keterangan }),
    toValues: (b) => ({ nama_lokasi: b.nama, keterangan: teks(b.keterangan) }),
  },
  sumber: {
    model: SumberDarah,
    pk: 'id_sumber',
    kolomNama: 'nama_sumber',
    label: 'sumber',
    toDto: (r) => ({ id: r.id_sumber, nama: r.nama_sumber, alamat: r.alamat, kontak: r.kontak }),
    toValues: (b) => ({ nama_sumber: b.nama, alamat: teks(b.alamat), kontak: teks(b.kontak) }),
  },
};

function buatService({ model, pk, kolomNama, label, toDto, toValues }) {
  async function findOrFail(id) {
    const row = await model.findByPk(id);
    if (!row) throw new ApiError(404, MSG.tidakDitemukan);
    return row;
  }

  async function assertUnique(nama, currentId) {
    const dupe = await model.findOne({ where: { [kolomNama]: nama, [pk]: { [Op.ne]: currentId || 0 } } });
    if (dupe) throw new ApiError(422, MSG.validasi, { nama: `Nama ${label} sudah terdaftar.` });
  }

  async function list(q) {
    const where = isBlank(q) ? {} : { [kolomNama]: likeContains(q) };
    const rows = await model.findAll({ where, order: [[kolomNama, 'ASC']] });
    return rows.map(toDto);
  }

  async function get(id) {
    return toDto(await findOrFail(id));
  }

  async function create(body) {
    await assertUnique(body.nama, null);
    return toDto(await model.create(toValues(body)));
  }

  async function update(id, body) {
    const row = await findOrFail(id);
    await assertUnique(body.nama, id);
    await row.update(toValues(body));
    return toDto(row);
  }

  async function remove(id) {
    const row = await findOrFail(id);
    const dipakai = await KantongDarah.count({ where: { [pk]: id } });
    if (dipakai > 0) throw new ApiError(409, MSG.masihDipakai);
    await row.destroy();
  }

  return { list, get, create, update, remove };
}

module.exports = {
  golongan: buatService(KONFIG.golongan),
  lokasi: buatService(KONFIG.lokasi),
  sumber: buatService(KONFIG.sumber),
};