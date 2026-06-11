const express = require('express');
const router = express.Router();
const { getDashboardStats, getWorkloadDistribution } = require('../controllers/dashboardController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.get('/stats', verifyToken, getDashboardStats);
router.get('/workload', verifyToken, isAdmin, getWorkloadDistribution);

module.exports = router;
