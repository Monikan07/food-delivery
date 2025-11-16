const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema(
  {
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
    // Optional reference to a registered user (e.g., owner/admin)
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    // Display name for customer who wrote the review (public customers use this)
    userName: { type: String, default: '' },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, default: '' },
    // Simple like count for admin/owner appreciation
    likes: { type: Number, default: 0 },
    // Admin/owner reply to this review
    adminReply: {
      text: { type: String, default: '' },
      repliedAt: { type: Date },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Review', ReviewSchema);
