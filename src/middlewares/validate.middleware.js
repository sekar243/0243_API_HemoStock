const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');
const { MSG } = require('../utils/helpers');

function validate(rules, options = {}) {
  const cekHasil = (req, res, next) => {
    const hasil = validationResult(req);
    if (hasil.isEmpty()) return next();

    const errors = {};
    for (const e of hasil.array()) {
      const key = e.path || e.param || '_';
      if (!errors[key]) errors[key] = e.msg;
    }
    return next(new ApiError(422, options.message || MSG.validasi, errors));
  };
  return [...rules, cekHasil];
}

module.exports = validate;