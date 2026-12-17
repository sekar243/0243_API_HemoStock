const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pengguna = require('./dataPengguna.model')(sequelize, DataTypes);
const { GolonganDarah, LokasiPenyimpanan, SumberDarah } = require('./dataPendukung.model')(sequelize, DataTypes);
const KantongDarah = require('./kantongDarah.model')(sequelize, DataTypes);

KantongDarah.belongsTo(GolonganDarah, { foreignKey: 'id_golongan', as: 'golongan' });
KantongDarah.belongsTo(LokasiPenyimpanan, { foreignKey: 'id_lokasi', as: 'lokasi' });
KantongDarah.belongsTo(SumberDarah, { foreignKey: 'id_sumber', as: 'sumber' });
KantongDarah.belongsTo(Pengguna, { foreignKey: 'id_pengguna', as: 'pencatat' });

GolonganDarah.hasMany(KantongDarah, { foreignKey: 'id_golongan' });
LokasiPenyimpanan.hasMany(KantongDarah, { foreignKey: 'id_lokasi' });
SumberDarah.hasMany(KantongDarah, { foreignKey: 'id_sumber' });
Pengguna.hasMany(KantongDarah, { foreignKey: 'id_pengguna' });

module.exports = {
  sequelize,
  Pengguna,
  GolonganDarah,
  LokasiPenyimpanan,
  SumberDarah,
  KantongDarah,
};