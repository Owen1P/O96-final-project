// src/routes/chartRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getSummaryChart,
  getReportsChart,
} = require('../controllers/chartController');

router.get('/summary-chart', authMiddleware, getSummaryChart);
router.get('/reports-chart', authMiddleware, getReportsChart);

module.exports = router;
