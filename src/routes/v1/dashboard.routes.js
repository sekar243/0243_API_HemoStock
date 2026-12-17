const express = require('express');
const router = express.Router();

const controller = require('../../controllers/dashboard.controller');
const { authenticate } = require('../../middlewares/auth.middleware');

router.get('/', authenticate, controller.summary);

module.exports = router;