const service = require('../services/kantong.service');
const { catchAsync, MSG, parseId } = require('../utils/helpers');

const list = catchAsync(async (req, res) => {
  res.json({ data: await service.list(req.query) });
});

const get = catchAsync(async (req, res) => {
  res.json({ data: await service.get(parseId(req.params.id)) });
});

const create = catchAsync(async (req, res) => {
  const data = await service.create(req.body, req.user.id);
  res.status(201).json({ message: MSG.berhasilSimpan, data });
});

const update = catchAsync(async (req, res) => {
  const data = await service.update(parseId(req.params.id), req.body);
  res.json({ message: MSG.berhasilUbah, data });
});

const remove = catchAsync(async (req, res) => {
  await service.remove(parseId(req.params.id));
  res.json({ message: MSG.berhasilHapus });
});

module.exports = { list, get, create, update, remove };