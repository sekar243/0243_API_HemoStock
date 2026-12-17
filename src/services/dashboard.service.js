const { Op } = require('sequelize');
const { KantongDarah, GolonganDarah } = require('../models');
const { today, addDays } = require('../utils/helpers');

async function summary() {
  const hariIni = today();
  const batasHari = Number(process.env.NEAR_EXPIRY_DAYS) || 7;
  const batas = addDays(hariIni, batasHari);

  const [total, mendekati, melewati, golongan, perGolongan] = await Promise.all([
    KantongDarah.count(),
    KantongDarah.count({ where: { tanggal_kedaluwarsa: { [Op.between]: [hariIni, batas] } } }),
    KantongDarah.count({ where: { tanggal_kedaluwarsa: { [Op.lt]: hariIni } } }),
    GolonganDarah.findAll({ order: [['nama_golongan', 'ASC']] }),
    KantongDarah.count({ attributes: ['id_golongan'], group: ['id_golongan'] }),
  ]);

  const jumlah = new Map(perGolongan.map((r) => [r.id_golongan, Number(r.count)]));
  return {
    total,
    mendekati,
    melewati,
    batas_hari: batasHari,
    per_golongan: golongan.map((g) => ({ nama_golongan: g.nama_golongan, jumlah: jumlah.get(g.id_golongan) || 0 })),
  };
}

module.exports = { summary };