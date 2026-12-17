const ApiError = require('../utils/ApiError');
const { MSG } = require('../utils/helpers');

function validate(schema, options = {}) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body || {}, {
      abortEarly: false,
      stripUnknown: true,
    });
    if (error) {
      const errors = {};
      for (const d of error.details) {
        const key = d.path[0] || '_';
        if (!errors[key]) errors[key] = d.message;
      }
      return next(new ApiError(422, options.message || MSG.validasi, errors));
    }
    req.body = value;
    return next();
  };
}

module.exports = validate;