const express = require('express');
const router = express.Router();
const deliveryController = require('../controllers/deliveryController');
const auth = require('../middleware/authMiddleware');

// Middleware to ensure the user is a Delivery Partner
const isDeliveryPartner = (req, res, next) => {
    // Adding robustness check for req.user
    if (!req.user || req.user.role !== 'deliveryPartner') {
        return res.status(403).json({ msg: 'Access denied: Requires Delivery Partner role.' });
    }
    next();
};

// Apply auth and role check to all routes below
router.use(auth, isDeliveryPartner); 

// @route   GET /api/delivery/pending
// @desc    View Pending Orders (Ready for Delivery)
router.get('/pending', deliveryController.getPendingOrders); 

// @route   POST /api/delivery/claim/:id
// @desc    Claim a prepared order for this delivery partner
router.post('/claim/:id', deliveryController.claimOrder);

// @route   GET /api/delivery/my
// @desc    View orders assigned to the logged-in delivery partner
router.get('/my', deliveryController.getMyOrders);

// @route   PUT /api/delivery/status/:id
// @desc    Update delivery status (Out for Delivery, Delivered)
router.put('/status/:id', deliveryController.updateDeliveryStatus); 

// @route   PUT /api/delivery/availability
// @desc    Update partner's availability status
router.put('/availability', deliveryController.updateAvailabilityStatus);

module.exports = router;