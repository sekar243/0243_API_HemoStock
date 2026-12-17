const express = require('express');
const router = express.Router();

const controller = require('../../controllers/kantong.controller');
const validate = require('../../middlewares/validate.middleware');
const { authenticate, requireRole } = require('../../middlewares/auth.middleware');
const { kantong } = require('../../validations/kantong.validation');

router.get('/', authenticate, controller.list);
router.get('/:id', authenticate, controller.get);
// admin dan petugas
router.post('/', authenticate, validate(kantong), controller.create);
router.put('/:id', authenticate, validate(kantong), controller.update);
// Admin
router.delete('/:id', authenticate, requireRole('Admin'), controller.remove);

module.exports = router;