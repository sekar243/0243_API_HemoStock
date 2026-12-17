const express = require('express');
const router = express.Router();

const controller = require('../../controllers/pengguna.controller');
const validate = require('../../middlewares/validate.middleware');
const { authenticate, requireRole } = require('../../middlewares/auth.middleware');
const validation = require('../../validations/pengguna.validation');

// admin
router.get('/', authenticate, requireRole('Admin'), controller.list);
router.get('/:id', authenticate, requireRole('Admin'), controller.get);
router.post('/', authenticate, requireRole('Admin'), validate(validation.create), controller.create);
router.put('/:id', authenticate, requireRole('Admin'), validate(validation.update), controller.update);
router.delete('/:id', authenticate, requireRole('Admin'), controller.remove);

module.exports = router;