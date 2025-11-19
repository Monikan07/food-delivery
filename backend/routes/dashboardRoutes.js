const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const auth = require('../middleware/authMiddleware');

// Only restaurant owners (admins) should access the dashboard
const isOwner = (req, res, next) => {
  if (!req.user || req.user.role !== 'restaurantOwner') {
    return res.status(403).json({ msg: 'Access denied: Requires Restaurant Owner role.' });
  }
  next();
};

// @route   GET /api/dashboard/stats
// @desc    Get high-level metrics for the admin dashboard
// @access  Private (Owner)
router.get('/stats', auth, isOwner, dashboardController.getDashboardStats);

module.exports = router;
