const { Router } = require('express');
const authRoutes = require('./auth.routes');
const usersRoutes = require('./users.routes');
const recordsRoutes = require('./records.routes');
const dashboardRoutes = require('./dashboard.routes');

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', usersRoutes);
router.use('/records', recordsRoutes);
router.use('/dashboard', dashboardRoutes);

module.exports = router;
