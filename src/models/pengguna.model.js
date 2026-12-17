module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'Pengguna',
    {
      id_pengguna: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      nama: { type: DataTypes.STRING(100), allowNull: false },
      username: { type: DataTypes.STRING(50), allowNull: false, unique: true },
      password_hash: { type: DataTypes.STRING(255), allowNull: false },
      role: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'Petugas' },
    },
    { tableName: 'pengguna', timestamps: false }
  );