const express = require('express');
const router = express.Router();

const controller = require('../../controllers/dataPendukung.controller');
const validate = require('../../middlewares/validate.middleware');
const { authenticate, requireRole } = require('../../middlewares/auth.middleware');
const validation = require('../../validations/dataPendukung.validation');

// Golongan darah
router.get('/golongan', authenticate, controller.golongan.list);
router.get('/golongan/:id', authenticate, controller.golongan.get);
router.post('/golongan', authenticate, requireRole('Admin'), validate(validation.golongan), controller.golongan.create);
router.put('/golongan/:id', authenticate, requireRole('Admin'), validate(validation.golongan), controller.golongan.update);
router.delete('/golongan/:id', authenticate, requireRole('Admin'), controller.golongan.remove);

// Lokasi penyimpanan
router.get('/lokasi', authenticate, controller.lokasi.list);
router.get('/lokasi/:id', authenticate, controller.lokasi.get);
router.post('/lokasi', authenticate, requireRole('Admin'), validate(validation.lokasi), controller.lokasi.create);
router.put('/lokasi/:id', authenticate, requireRole('Admin'), validate(validation.lokasi), controller.lokasi.update);
router.delete('/lokasi/:id', authenticate, requireRole('Admin'), controller.lokasi.remove);

// Sumber darah 
router.get('/sumber', authenticate, controller.sumber.list);
router.get('/sumber/:id', authenticate, controller.sumber.get);
router.post('/sumber', authenticate, requireRole('Admin'), validate(validation.sumber), controller.sumber.create);
router.put('/sumber/:id', authenticate, requireRole('Admin'), validate(validation.sumber), controller.sumber.update);
router.delete('/sumber/:id', authenticate, requireRole('Admin'), controller.sumber.remove);

module.exports = router;