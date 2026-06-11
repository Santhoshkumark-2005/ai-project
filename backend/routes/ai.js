const express = require('express');
const router = express.Router();
const { predictDelay, simulateImpact } = require('../controllers/aiController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.post('/predict-delay', verifyToken, predictDelay);
router.post('/simulate', verifyToken, isAdmin, simulateImpact);

module.exports = router;
