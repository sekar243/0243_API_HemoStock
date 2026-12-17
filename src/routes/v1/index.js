const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const dashboardRoutes = require('./dashboard.routes');
const kantongRoutes = require('./kantong.routes');
const dataPendukungRoutes = require('./dataPendukung.routes');
const penggunaRoutes = require('./pengguna.routes');

router.get('/health', (req, res) => res.json({ status: 'ok', app: 'HemoStock' }));

router.use('/auth', authRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/kantong', kantongRoutes);
// golongan, lokasi, dan sumber (alamat: /golongan, /lokasi, /sumber)
router.use('/', dataPendukungRoutes);
router.use('/pengguna', penggunaRoutes);

module.exports = router;