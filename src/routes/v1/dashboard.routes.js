const service = require('../services/dashboard.service');
const { catchAsync } = require('../utils/helpers');

const summary = catchAsync(async (req, res) => {
  res.json({ data: await service.summary() });
});

module.exports = { summary };