const services = require('../services/dataPendukung.service');
const { catchAsync, MSG, parseId } = require('../utils/helpers');

function buatController(service) {
  return {
    list: catchAsync(async (req, res) => {
      res.json({ data: await service.list(req.query.q) });
    }),
    get: catchAsync(async (req, res) => {
      res.json({ data: await service.get(parseId(req.params.id)) });
    }),
    create: catchAsync(async (req, res) => {
      const data = await service.create(req.body);
      res.status(201).json({ message: MSG.berhasilSimpan, data });
    }),
    update: catchAsync(async (req, res) => {
      const data = await service.update(parseId(req.params.id), req.body);
      res.json({ message: MSG.berhasilUbah, data });
    }),
    remove: catchAsync(async (req, res) => {
      await service.remove(parseId(req.params.id));
      res.json({ message: MSG.berhasilHapus });
    }),
  };
}

module.exports = {
  golongan: buatController(services.golongan),
  lokasi: buatController(services.lokasi),
  sumber: buatController(services.sumber),
};