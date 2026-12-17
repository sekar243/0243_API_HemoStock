const authService = require('../services/auth.service');
const { catchAsync, MSG } = require('../utils/helpers');
const ApiError = require('../utils/ApiError');

const register = catchAsync(async (req, res) => {
  await authService.register(req.body);
  res.status(201).json({ message: 'Registrasi berhasil. Silakan login.' });
});

const login = catchAsync(async (req, res) => {
  const data = await authService.login(req.body);
  res.json({ message: 'Login berhasil.', data });
});

const refresh = catchAsync(async (req, res) => {
  if (!req.body || !req.body.refresh_token) throw new ApiError(401, MSG.sesiBerakhir);
  const data = await authService.refresh(req.body.refresh_token);
  res.json({ message: 'Token diperbarui.', data });
});

const me = (req, res) => {
  res.json({ data: req.user });
};

module.exports = { register, login, refresh, me };