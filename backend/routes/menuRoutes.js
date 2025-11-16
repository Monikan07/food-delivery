const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const auth = require('../middleware/authMiddleware');

const isOwner = (req, res, next) => {
    if (req.user.role !== 'restaurantOwner') {
        return res.status(403).json({ msg: 'Access denied: Requires Restaurant Owner role.' });
    }
    next();
};

// Public route for customers
router.get('/public', menuController.getPublicMenuItems);

// Owner-only routes
router.post('/', auth, isOwner, menuController.addMenuItem);

// List all menu items for the logged-in owner
router.get('/owner', auth, isOwner, menuController.getRestaurantMenuItems);

// (Optional) generic list route if needed elsewhere
router.get('/', auth, isOwner, menuController.getRestaurantMenuItems); 

// Single item by id (must come after /owner)
router.get('/:id', auth, isOwner, menuController.getMenuItemById); 

router.put('/:id', auth, isOwner, menuController.updateMenuItem); 

router.put('/availability/:id', auth, isOwner, menuController.updateAvailability);

router.delete('/:id', auth, isOwner, menuController.deleteMenuItem);

module.exports = router;