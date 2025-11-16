const Review = require('../models/Review');

// Create new review
exports.createReview = async (req, res) => {
  try {
    const { menuItemId, rating, comment, userName } = req.body;
    if (!menuItemId || !rating) {
      return res.status(400).json({ msg: 'menuItemId and rating are required.' });
    }

    const review = new Review({
      menuItem: menuItemId,
      // For public customers we primarily rely on userName. If an authenticated user exists, store it.
      user: req.user ? req.user.userId : undefined,
      userName: userName || '',
      rating,
      comment: comment || '',
    });

    const saved = await review.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error while creating review.' });
  }
};

// Get all reviews (admin/owner view)
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .sort({ createdAt: -1 })
      // include image and price so owner Reviews page can show them
      .populate('menuItem', 'name image price')
      .populate('user', 'name email');
    res.json(reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error while fetching reviews.' });
  }
};

// Get reviews by menu item
exports.getReviewsByMenuItem = async (req, res) => {
  try {
    const { menuItemId } = req.params;
    const reviews = await Review.find({ menuItem: menuItemId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error while fetching reviews.' });
  }
};

// Get review statistics (average rating, count) for a menu item
exports.getReviewStats = async (req, res) => {
  try {
    const { menuItemId } = req.params;

    const mongoose = require('mongoose');

    // If the id is not a valid ObjectId, return empty stats instead of throwing
    if (!mongoose.Types.ObjectId.isValid(menuItemId)) {
      return res.json({ avgRating: 0, count: 0, totalLikes: 0 });
    }

    const stats = await Review.aggregate([
      { $match: { menuItem: new mongoose.Types.ObjectId(menuItemId) } },
      {
        $group: {
          _id: '$menuItem',
          avgRating: { $avg: '$rating' },
          count: { $sum: 1 },
          totalLikes: { $sum: '$likes' },
        },
      },
    ]);

    if (!stats.length) {
      return res.json({ avgRating: 0, count: 0, totalLikes: 0 });
    }

    res.json({
      avgRating: stats[0].avgRating,
      count: stats[0].count,
      totalLikes: stats[0].totalLikes || 0,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error while fetching review stats.' });
  }
};

// Delete review (admin/owner moderation)
exports.deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Review.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ msg: 'Review not found.' });
    }

    res.json({ msg: 'Review deleted successfully.' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error while deleting review.' });
  }
};

// Like review (admin/owner)
exports.likeReview = async (req, res) => {
  try {
    const { id } = req.params;

    const review = await Review.findById(id);
    if (!review) {
      return res.status(404).json({ msg: 'Review not found.' });
    }

    // Simple toggle: if already liked (likes > 0), unlike by decrementing once.
    // Otherwise, like by incrementing once.
    const currentLikes = typeof review.likes === 'number' ? review.likes : 0;
    review.likes = currentLikes > 0 ? currentLikes - 1 : currentLikes + 1;

    await review.save();
    res.json(review);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error while liking review.' });
  }
};

// Reply to a review (admin/owner action)
exports.replyToReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ msg: 'Reply text is required.' });
    }

    const updated = await Review.findByIdAndUpdate(
      id,
      { adminReply: { text: text.trim(), repliedAt: new Date() } },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ msg: 'Review not found.' });
    }

    res.json(updated);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error while replying to review.' });
  }
};
