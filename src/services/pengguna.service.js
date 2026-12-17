const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const { Pengguna, KantongDarah } = require('../models');
const ApiError = require('../utils/ApiError');
const { MSG, isBlank, likeContains } = require('../utils/helpers');

const toDto = (u) => ({ id: u.id_pengguna, nama: u.nama, username: u.username, role: u.role });

async function findOrFail(id) {
  const row = await Pengguna.findByPk(id);
  if (!row) throw new ApiError(404, MSG.tidakDitemukan);
  return row;
}

const countAdmins = () => Pengguna.count({ where: { role: 'Admin' } });

async function assertUsernameFree(username, currentId) {
  const dupe = await Pengguna.findOne({ where: { username, id_pengguna: { [Op.ne]: currentId || 0 } } });
  if (dupe) throw new ApiError(422, MSG.validasi, { username: MSG.akunDipakai });
}

async function list(q) {
  const where = isBlank(q) ? {} : { [Op.or]: [{ nama: likeContains(q) }, { username: likeContains(q) }] };
  const rows = await Pengguna.findAll({ where, order: [['nama', 'ASC']] });
  return rows.map(toDto);
}

async function get(id) {
  return toDto(await findOrFail(id));
}

async function create({ nama, username, password, role }) {
  await assertUsernameFree(username, null);
  const password_hash = await bcrypt.hash(password, 10);
  const row = await Pengguna.create({ nama, username, password_hash, role });
  return toDto(row);
}

async function update(id, { nama, username, password, role }) {
  const row = await findOrFail(id);
  await assertUsernameFree(username, id);

  if (row.role === 'Admin' && role !== 'Admin' && (await countAdmins()) <= 1) {
    throw new ApiError(409, MSG.adminTerakhir);
  }

  const values = { nama, username, role };
  if (!isBlank(password)) values.password_hash = await bcrypt.hash(password, 10);
  await row.update(values);
  return toDto(row);
}

async function remove(id, currentUserId) {
  const row = await findOrFail(id);

  if (id === currentUserId) throw new ApiError(409, MSG.akunSendiri);
  if (row.role === 'Admin' && (await countAdmins()) <= 1) throw new ApiError(409, MSG.adminTerakhir);
  if ((await KantongDarah.count({ where: { id_pengguna: id } })) > 0) throw new ApiError(409, MSG.masihDipakai);

  await row.destroy();
}

module.exports = { list, get, create, update, remove };