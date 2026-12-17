const bcrypt = require('bcryptjs');
const { Pengguna } = require('../models');
const ApiError = require('../utils/ApiError');
const { MSG } = require('../utils/helpers');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/tokens');

const DUMMY_HASH = bcrypt.hashSync('hemostock-dummy', 10);

const publicUser = (u) => ({ id: u.id_pengguna, nama: u.nama, username: u.username, role: u.role });

async function register({ nama, username, password }) {
  const dupe = await Pengguna.findOne({ where: { username } });
  if (dupe) throw new ApiError(422, MSG.validasi, { username: MSG.akunDipakai });

  const password_hash = await bcrypt.hash(password, 10);
  try {
    await Pengguna.create({ nama, username, password_hash, role: 'Petugas' });
  } catch (e) {
    if (e.name === 'SequelizeUniqueConstraintError') {
      throw new ApiError(422, MSG.validasi, { username: MSG.akunDipakai });
    }
    throw e;
  }
}

async function login({ username, password }) {
  const user = await Pengguna.findOne({ where: { username } });
  const ok = await bcrypt.compare(password, user ? user.password_hash : DUMMY_HASH);
  if (!user || !ok) throw new ApiError(401, MSG.loginSalah);

  return {
    access_token: signAccessToken(user),
    refresh_token: signRefreshToken(user),
    user: publicUser(user),
  };
}

async function refresh(refreshToken) {
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch (e) {
    throw new ApiError(401, MSG.sesiBerakhir);
  }
  const user = await Pengguna.findByPk(payload.sub);
  if (!user) throw new ApiError(401, MSG.sesiBerakhir);
  return { access_token: signAccessToken(user) };
}

module.exports = { register, login, refresh };