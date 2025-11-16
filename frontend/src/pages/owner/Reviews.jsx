import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { reviewAPI, menuAPI } from '../../services/api';
import { useToast } from '../../components/common/ToastProvider.jsx';

const Reviews = () => {
  const location = useLocation();
  const [reviews, setReviews] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedMenuItem, setSelectedMenuItem] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [replyTexts, setReplyTexts] = useState({});
  const { showToast } = useToast();

  const loadReviews = useCallback(async () => {
    try {
      setLoading(true);
      const reviewsData = await reviewAPI.getAllReviews();
      setReviews(reviewsData);
      setError(null);
    } catch (err) {
      console.error('Error loading reviews:', err);
      setError('Failed to load reviews. Please try again.');
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMenuItems = useCallback(async () => {
    try {
      const items = await menuAPI.getAllMenuItems();
      setMenuItems(items);
    } catch (err) {
      console.error('Error loading menu items:', err);
    }
  }, []);

  useEffect(() => {
    loadReviews();
    loadMenuItems();
  }, [location.pathname, location.search, loadReviews, loadMenuItems]);

  const handleDeleteReview = async (reviewId) => {
    try {
      await reviewAPI.deleteReview(reviewId);
      showToast('Review deleted successfully!', 'success');
      loadReviews();
    } catch (err) {
      console.error('Error deleting review:', err);
      showToast(err.message || 'Failed to delete review.', 'error');
    }
  };

  const handleLikeReview = async (reviewId) => {
    try {
      await reviewAPI.likeReview(reviewId);
      showToast('Liked review.', 'success');
      loadReviews();
    } catch (err) {
      console.error('Error liking review:', err);
      showToast(err.message || 'Failed to like review.', 'error');
    }
  };

  const handleReplyToReview = async (reviewId) => {
    const text = (replyTexts[reviewId] || '').trim();
    if (!text) {
      showToast('Please enter a reply before sending.', 'warning');
      return;
    }

    try {
      await reviewAPI.replyToReview(reviewId, text);
      showToast('Reply added successfully.', 'success');
      setReplyTexts((prev) => ({ ...prev, [reviewId]: '' }));
      loadReviews();
    } catch (err) {
      console.error('Error replying to review:', err);
      showToast(err.message || 'Failed to reply to review.', 'error');
    }
  };

  const filteredReviews = selectedMenuItem === 'All'
    ? reviews
    : reviews.filter(review => review.menuItem?._id === selectedMenuItem);

  // Group reviews by menu item for better display
  const reviewsByItem = filteredReviews.reduce((acc, review) => {
    const itemId = review.menuItem?._id || 'unknown';
    if (!acc[itemId]) {
      acc[itemId] = {
        menuItem: review.menuItem,
        reviews: [],
        averageRating: 0,
        totalLikes: 0,
      };
    }
    acc[itemId].reviews.push(review);
    return acc;
  }, {});

  // Calculate average rating for each item
  Object.keys(reviewsByItem).forEach(itemId => {
    const item = reviewsByItem[itemId];
    if (item.reviews.length > 0) {
      item.averageRating = (
        item.reviews.reduce((sum, r) => sum + r.rating, 0) / item.reviews.length
      ).toFixed(1);
    }
    item.totalLikes = item.reviews.reduce((sum, r) => sum + (r.likes || 0), 0);
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-yellow-400 py-5 mb-6">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Food Reviews</h1>
        </div>
      </div>

      {/* Filter */}
      <div className="container mx-auto px-6 mb-6">
        <div className="flex items-center gap-4">
          <label className="text-gray-700 font-semibold">Filter by Food Item:</label>
          <select
            value={selectedMenuItem}
            onChange={(e) => setSelectedMenuItem(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option value="All">All Items</option>
            {menuItems.map(item => (
              <option key={item._id} value={item._id}>{item.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Reviews List */}
      {loading && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-xl">Loading reviews...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-12">
          <p className="text-red-600 text-xl">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="container mx-auto px-6 pb-6">
          {Object.keys(reviewsByItem).length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-xl">No reviews found. Be the first to review!</p>
            </div>
          ) : (
            <div className="space-y-8">
              {Object.values(reviewsByItem).map((itemGroup, index) => {
                const menuItem = itemGroup.menuItem;
                const imageUrl = menuItem?.image 
                  ? (menuItem.image.startsWith('http') ? menuItem.image : `http://localhost:7000${menuItem.image}`)
                  : '';

                return (
                  <div key={menuItem?._id || index} className="bg-white border border-gray-200 rounded-lg shadow-md p-6">
                    {/* Food Item Header */}
                    <div className="flex items-center gap-6 mb-6 pb-6 border-b border-gray-200">
                      <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={imageUrl || `https://via.placeholder.com/200x200?text=${encodeURIComponent(menuItem?.name || 'Food')}`}
                          alt={menuItem?.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = `https://via.placeholder.com/200x200?text=${encodeURIComponent(menuItem?.name || 'Food')}`;
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">{menuItem?.name || 'Unknown Item'}</h3>
                        <div className="flex items-center gap-4">
                          <span className="text-yellow-400 text-xl">★</span>
                          <span className="text-lg font-semibold text-gray-800">
                            {itemGroup.averageRating} ({itemGroup.reviews.length} {itemGroup.reviews.length === 1 ? 'review' : 'reviews'})
                          </span>
                          <span className="text-sm text-gray-600">
                            Likes: <span className="font-semibold">{itemGroup.totalLikes}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Reviews for this item */}
                    <div className="space-y-4">
                      {itemGroup.reviews.map((review) => (
                        <div key={review._id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold text-gray-800">{review.userName}</p>
                              <div className="flex items-center gap-1 mt-1">
                                {[1, 2, 3, 4, 5].map(star => (
                                  <span
                                    key={star}
                                    className={`text-lg ${review.rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                                  >
                                    ★
                                  </span>
                                ))}
                                <span className="ml-2 text-sm text-gray-600">({review.rating}/5)</span>
                              </div>
                            </div>
                            <button
                              onClick={() => handleDeleteReview(review._id)}
                              className="text-red-600 hover:text-red-800 text-sm font-semibold"
                            >
                              Delete
                            </button>
                          </div>
                          {review.comment && (
                            <p className="text-gray-700 mt-2">{review.comment}</p>
                          )}
                          <div className="flex items-center gap-3 mt-3">
                            <button
                              type="button"
                              onClick={() => handleLikeReview(review._id)}
                              className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-semibold hover:bg-yellow-200 transition"
                            >
                              <span className="mr-1">👍</span>
                              {review.likes > 0 ? 'Unlike' : 'Like'} ({review.likes || 0})
                            </button>
                            {review.adminReply && review.adminReply.text && (
                              <span className="text-xs text-gray-600">
                                Replied on {new Date(review.adminReply.repliedAt).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                          {review.adminReply && review.adminReply.text && (
                            <div className="mt-3 border-l-4 border-yellow-400 pl-3 text-sm text-gray-800 bg-yellow-50 rounded-r-lg py-2">
                              <p className="font-semibold mb-1">YumYard Restaurant</p>
                              <p>{review.adminReply.text}</p>
                            </div>
                          )}
                          <div className="mt-4 pt-3 border-t border-dashed border-gray-200">
                            <label className="block text-xs font-semibold text-gray-700 mb-1">
                              Reply as Admin:
                            </label>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={replyTexts[review._id] || ''}
                                onChange={(e) =>
                                  setReplyTexts((prev) => ({
                                    ...prev,
                                    [review._id]: e.target.value,
                                  }))
                                }
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                                placeholder="Write a reply..."
                              />
                              <button
                                type="button"
                                onClick={() => handleReplyToReview(review._id)}
                                className="px-4 py-2 bg-yellow-400 text-gray-800 rounded-lg text-sm font-semibold hover:bg-yellow-500 transition"
                              >
                                Send
                              </button>
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Reviews;

