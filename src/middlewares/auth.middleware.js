const { Pengguna } = require('../models');
const ApiError = require('../utils/ApiError');
const { catchAsync, MSG } = require('../utils/helpers');
const { verifyAccessToken } = require('../utils/tokens');

const authenticate = catchAsync(async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) throw new ApiError(401, MSG.sesiBerakhir);

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (e) {
    throw new ApiError(401, MSG.sesiBerakhir);
  }

  const user = await Pengguna.findByPk(payload.sub, { attributes: ['id_pengguna', 'nama', 'username', 'role'] });
  if (!user) throw new ApiError(401, MSG.sesiBerakhir);

  req.user = { id: user.id_pengguna, nama: user.nama, username: user.username, role: user.role };
  next();
});

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ApiError(403, MSG.tidakAdaIzin));
    }
    return next();
  };
}

module.exports = { authenticate, requireRole };