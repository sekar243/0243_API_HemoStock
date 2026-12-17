module.exports = (sequelize, DataTypes) => {
  const GolonganDarah = sequelize.define(
    'GolonganDarah',
    {
      id_golongan: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      nama_golongan: { type: DataTypes.STRING(5), allowNull: false, unique: true },
    },
    { tableName: 'golongan_darah', timestamps: false }
  );

  const LokasiPenyimpanan = sequelize.define(
    'LokasiPenyimpanan',
    {
      id_lokasi: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      nama_lokasi: { type: DataTypes.STRING(100), allowNull: false, unique: true },
      keterangan: { type: DataTypes.TEXT, allowNull: true },
    },
    { tableName: 'lokasi_penyimpanan', timestamps: false }
  );

  const SumberDarah = sequelize.define(
    'SumberDarah',
    {
      id_sumber: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      nama_sumber: { type: DataTypes.STRING(100), allowNull: false, unique: true },
      alamat: { type: DataTypes.TEXT, allowNull: false },
      kontak: { type: DataTypes.STRING(30), allowNull: false },
    },
    { tableName: 'sumber_darah', timestamps: false }
  );

  return { GolonganDarah, LokasiPenyimpanan, SumberDarah };
};