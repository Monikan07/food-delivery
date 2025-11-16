// Assuming this is in routes/orders.js
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const auth = require('../middleware/authMiddleware'); // For logged-in checks
// isOwner middleware needed here to restrict access to only Restaurant Owners

// Middleware to ensure the user is a Restaurant Owner
const isOwner = (req, res, next) => {
    if (req.user.role !== 'restaurantOwner') {
        return res.status(403).json({ msg: 'Access denied: Requires Restaurant Owner role.' });
    }
    next();
};

// @route   GET /api/orders/restaurant
// @desc    Get all orders for the logged-in restaurant
// @access  Private (Owner)
router.get('/restaurant', auth, isOwner, orderController.getRestaurantOrders);

// @route   PUT /api/orders/:id/status
// @desc    Update the status of a specific order
// @access  Private (Owner)
router.put('/:id/status', auth, isOwner, orderController.updateOrderStatus);

// @route   PUT /api/orders/cancel/:id
// @desc    Customer cancels their own order
// @access  Private (Authenticated User)
router.put('/cancel/:id', auth, orderController.cancelOrder);

module.exports = router;