const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const auth = require('../middleware/authMiddleware');

// Create review (customer) - public
router.post('/', reviewController.createReview);

// Get all reviews (admin/owner view) - protected
router.get('/all', auth, reviewController.getAllReviews);

// Get reviews for a specific menu item (customer) - public
router.get('/menu-item/:menuItemId', reviewController.getReviewsByMenuItem);

// Get review statistics for a menu item (customer) - public
router.get('/stats/:menuItemId', reviewController.getReviewStats);

// Delete a review (admin/owner)
router.delete('/:id', auth, reviewController.deleteReview);

// Like a review (admin/owner)
router.post('/:id/like', auth, reviewController.likeReview);

// Reply to a review (admin/owner)
router.post('/:id/reply', auth, reviewController.replyToReview);

module.exports = router;
