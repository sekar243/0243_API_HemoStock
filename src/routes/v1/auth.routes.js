const express = require('express');
const router = express.Router();

const controller = require('../../controllers/auth.controller');
const validate = require('../../middlewares/validate.middleware');
const { authenticate } = require('../../middlewares/auth.middleware');
const validation = require('../../validations/auth.validation');
const { MSG } = require('../../utils/helpers');

router.post('/register', validate(validation.register), controller.register);
router.post('/login', validate(validation.login, { message: MSG.loginKosong }), controller.login);
router.post('/refresh', controller.refresh);
router.get('/me', authenticate, controller.me);

module.exports = router;