module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'KantongDarah',
    {
      id_kantong: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      kode_kantong: { type: DataTypes.STRING(50), allowNull: false, unique: true },
      id_golongan: { type: DataTypes.INTEGER, allowNull: false },
      id_lokasi: { type: DataTypes.INTEGER, allowNull: false },
      id_sumber: { type: DataTypes.INTEGER, allowNull: false },
      id_pengguna: { type: DataTypes.INTEGER, allowNull: false },
      tanggal_kedaluwarsa: { type: DataTypes.DATEONLY, allowNull: false },
      status: { type: DataTypes.STRING(30), allowNull: false, defaultValue: 'Tersedia' },
      foto_label: { type: DataTypes.STRING(255), allowNull: true },
    },
    { tableName: 'kantong_darah', timestamps: false }
  );