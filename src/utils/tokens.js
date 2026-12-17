const jwt = require('jsonwebtoken');

const accessSecret = () => process.env.JWT_ACCESS_SECRET;
const refreshSecret = () => process.env.JWT_REFRESH_SECRET;

function signAccessToken(user) {
  return jwt.sign({ sub: user.id_pengguna, role: user.role, type: 'access' }, accessSecret(), {
    expiresIn: process.env.ACCESS_TOKEN_TTL || '15m',
  });
}

function signRefreshToken(user) {
  return jwt.sign({ sub: user.id_pengguna, type: 'refresh' }, refreshSecret(), {
    expiresIn: process.env.REFRESH_TOKEN_TTL || '7d',
  });
}

function verifyAccessToken(token) {
  const payload = jwt.verify(token, accessSecret());
  if (payload.type !== 'access') throw new Error('Jenis token salah');
  return payload;
}

function verifyRefreshToken(token) {
  const payload = jwt.verify(token, refreshSecret());
  if (payload.type !== 'refresh') throw new Error('Jenis token salah');
  return payload;
}

module.exports = { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken };