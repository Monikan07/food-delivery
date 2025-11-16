import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/customer/Navbar.jsx";
import { menuAPI, reviewAPI } from "../../services/api";
import { useToast } from "../../components/common/ToastProvider.jsx";

function getInitialCart() {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
}

const CustomerMenu = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState(getInitialCart);
   const [selectedItem, setSelectedItem] = useState(null);
  const [itemReviews, setItemReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [newReview, setNewReview] = useState({
    userName: "",
    rating: 5,
    comment: "",
  });
  const [customerLikes, setCustomerLikes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("customerLikes") || "{}");
    } catch {
      return {};
    }
  });
  const { showToast } = useToast();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await menuAPI.getAllMenuItems();
        const rawItems = Array.isArray(data) ? data : [];

        // Attach initial rating stats so cards only show ratings when reviews exist
        const itemsWithStats = await Promise.all(
          rawItems.map(async (item) => {
            try {
              const stats = await reviewAPI.getReviewStats(item._id);
              if (
                stats &&
                typeof stats.avgRating === "number" &&
                !Number.isNaN(stats.avgRating)
              ) {
                return {
                  ...item,
                  avgRating: stats.avgRating,
                  totalLikes: stats.totalLikes || 0,
                  reviewCount: stats.count || 0,
                };
              }
            } catch (err) {
              console.error("Failed to load review stats for item", item._id, err);
            }
            return item;
          })
        );

        setItems(itemsWithStats);
        setError("");
      } catch (err) {
        console.error("Failed to load menu", err);
        setError(err.message || "Failed to load menu items.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("customerLikes", JSON.stringify(customerLikes));
    } catch {
      // ignore storage errors
    }
  }, [customerLikes]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    // Normalize shape for cart: use id, name, price, image, description
    const normalized = {
      id: item._id,
      name: item.name,
      price: item.price,
      image:
        item.image ||
        `https://via.placeholder.com/400x400?text=${encodeURIComponent(
          item.name || "Food"
        )}`,
      desc: item.description || "",
    };

    const existing = cart.find((c) => c.id === normalized.id);
    let next;
    if (existing) {
      next = cart.map((c) =>
        c.id === normalized.id ? { ...c, qty: (c.qty || 0) + 1 } : c
      );
    } else {
      next = [...cart, { ...normalized, qty: 1 }];
    }
    setCart(next);
  };

  const filtered = items.filter((item) =>
    (item.name || "").toLowerCase().includes(query.toLowerCase())
  );

  const loadReviewsForItem = async (itemId) => {
    if (!itemId) return;
    try {
      setReviewsLoading(true);
      const data = await reviewAPI.getReviewsByMenuItem(itemId);
      setItemReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load reviews", err);
      setItemReviews([]);
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleOpenItem = (item) => {
    setSelectedItem(item);
    setItemReviews([]);
    setNewReview({ userName: "", rating: 5, comment: "" });
    loadReviewsForItem(item._id);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!selectedItem) return;

    if (!newReview.userName.trim()) {
      showToast("Please enter your name before submitting a review.", "warning");
      return;
    }

    if (!newReview.rating || newReview.rating < 1 || newReview.rating > 5) {
      showToast("Please select a rating between 1 and 5.", "warning");
      return;
    }

    try {
      await reviewAPI.createReview({
        menuItemId: selectedItem._id,
        userName: newReview.userName.trim(),
        rating: newReview.rating,
        comment: newReview.comment.trim(),
      });

      showToast("Thank you for your review!", "success");
      setNewReview({ userName: "", rating: 5, comment: "" });
      loadReviewsForItem(selectedItem._id);

      // Refresh average rating and total likes so badges update from "New" and 0
      try {
        const stats = await reviewAPI.getReviewStats(selectedItem._id);
        if (stats && typeof stats.avgRating === "number" && !Number.isNaN(stats.avgRating)) {
          setItems((prev) =>
            prev.map((it) =>
              it._id === selectedItem._id
                ? {
                    ...it,
                    avgRating: stats.avgRating,
                    totalLikes: stats.totalLikes || 0,
                    reviewCount: stats.count || 0,
                  }
                : it
            )
          );
          setSelectedItem((prev) =>
            prev && prev._id === selectedItem._id
              ? {
                  ...prev,
                  avgRating: stats.avgRating,
                  totalLikes: stats.totalLikes || 0,
                  reviewCount: stats.count || 0,
                }
              : prev
          );
        }
      } catch (statsErr) {
        console.error("Failed to refresh review stats", statsErr);
      }
    } catch (err) {
      console.error("Error submitting review", err);
      showToast(err.message || "Failed to submit review. Please try again.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white font-sans">
      <Navbar />

      <div className="py-10 px-6 md:px-16">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
          <div className="flex items-center w-full sm:w-96 bg-white rounded-full shadow-md px-4 py-2 border border-yellow-200 focus-within:ring-2 focus-within:ring-yellow-400">
            <input
              type="text"
              placeholder="Search your favorite dish..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

          <div className="bg-yellow-100 text-yellow-800 text-sm font-semibold px-4 py-2 rounded-full shadow-sm">
            🍽️ Result Count: {filtered.length}
          </div>
        </div>

        {loading ? (
          <div className="text-center text-gray-600 py-20">Loading menu...</div>
        ) : error ? (
          <div className="text-center text-red-500 py-20">{error}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-500 text-lg py-20">
            No dishes found. Try a different search.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((item) => {
              const hasRating =
                typeof item.avgRating === "number" &&
                !Number.isNaN(item.avgRating) &&
                (item.reviewCount || 0) > 0;
              const isLikedByCustomer = !!customerLikes[item._id];
              const likeCount = (item.totalLikes || 0) + (isLikedByCustomer ? 1 : 0);

              return (
                <div
                  key={item._id}
                  onClick={() => handleOpenItem(item)}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border border-yellow-100 overflow-hidden flex flex-col cursor-pointer"
                >
                  <div className="relative">
                    <img
                      src={
                        item.image ||
                        `https://via.placeholder.com/400x400?text=${encodeURIComponent(
                          item.name || "Food"
                        )}`
                      }
                      alt={item.name}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/400x400?text=${encodeURIComponent(
                          item.name || "Food"
                        )}`;
                      }}
                    />
                    {hasRating && (
                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-2 py-1 rounded-full bg-black/70 text-xs font-semibold text-yellow-300">
                        <span>★</span>
                        <span>{item.avgRating.toFixed(1)}</span>
                      </div>
                    )}
                    <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/70 text-[11px] font-semibold text-yellow-200">
                      <span>👍</span>
                      <span>{likeCount}</span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between flex-1 p-4">
                    <div className="mb-2">
                      <h3 className="text-lg font-bold text-gray-800 mb-1">
                        {item.name}
                      </h3>
                      {item.description && (
                        <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                          {item.description}
                        </p>
                      )}
                      <p className="text-xs font-semibold text-gray-600 mb-1">
                        Restaurant: <span className="text-gray-800">YumYard</span>
                      </p>
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          item.isAvailable
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.isAvailable ? "Available" : "Currently unavailable"}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-semibold text-yellow-700 text-lg">
                        ₹{item.price?.toFixed ? item.price.toFixed(1) : item.price}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(item);
                        }}
                        disabled={!item.isAvailable}
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-semibold hover:shadow-md hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <button
          onClick={() => navigate("/customer-cart")}
          className="fixed bottom-6 right-6 bg-yellow-500 text-white px-5 py-3 rounded-full shadow-lg hover:bg-yellow-600 transition-all flex items-center gap-2 font-semibold"
        >
          🛒 View Cart ({cart.reduce((sum, item) => sum + (item.qty || 0), 0)})
        </button>
      )}

      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/40 z-40 flex justify-center items-start pt-24"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl mx-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="relative">
                <img
                  src={
                    selectedItem.image ||
                    `https://via.placeholder.com/600x400?text=${encodeURIComponent(
                      selectedItem.name || "Food"
                    )}`
                  }
                  alt={selectedItem.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/70 text-xs font-semibold text-yellow-300">
                  {typeof selectedItem.avgRating === "number" &&
                  !Number.isNaN(selectedItem.avgRating) ? (
                    <>
                      <span>★</span>
                      <span>{selectedItem.avgRating.toFixed(1)}</span>
                    </>
                  ) : (
                    <span>New</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-3 right-3 bg-white/90 rounded-full w-8 h-8 flex items-center justify-center text-gray-700 shadow"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold text-gray-800">{selectedItem.name}</h3>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomerLikes((prev) => ({
                        ...prev,
                        [selectedItem._id]: prev[selectedItem._id] ? 0 : 1,
                      }));
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/5 text-xs font-semibold text-gray-700 border border-yellow-300 hover:bg-yellow-50 transition"
                  >
                    <span>👍</span>
                    <span>{customerLikes[selectedItem._id] ? "Unlike" : "Like"}</span>
                  </button>
                </div>
                <p className="text-sm text-gray-600">
                  {selectedItem.description || "No description available."}
                </p>
                <p className="text-xs font-semibold text-gray-600">
                  Restaurant: <span className="text-gray-800">YumYard</span>
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                      selectedItem.isAvailable
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {selectedItem.isAvailable ? "Available" : "Currently unavailable"}
                  </span>
                  <span className="text-xl font-bold text-yellow-700">
                    ₹{selectedItem.price?.toFixed
                      ? selectedItem.price.toFixed(1)
                      : selectedItem.price}
                  </span>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(selectedItem);
                      setSelectedItem(null);
                    }}
                    disabled={!selectedItem.isAvailable}
                    className="px-5 py-2 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-semibold hover:shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add to Cart
                  </button>
                </div>

                <div className="mt-6 border-t border-gray-200 pt-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-gray-800">Customer Reviews</h4>
                    {reviewsLoading && (
                      <span className="text-xs text-gray-500">Loading reviews...</span>
                    )}
                  </div>

                  {!reviewsLoading && itemReviews.length === 0 && (
                    <p className="text-sm text-gray-500">
                      No reviews yet. Be the first to review this dish!
                    </p>
                  )}

                  {itemReviews.length > 0 && (
                    <div className="max-h-40 overflow-y-auto space-y-3 pr-1">
                      {itemReviews.map((rev) => (
                        <div
                          key={rev._id}
                          className="bg-gray-50 rounded-lg px-3 py-2 border border-gray-200 text-sm"
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-semibold text-gray-800">
                              {rev.userName || "Customer"}
                            </span>
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <span
                                  key={star}
                                  className={`text-xs ${
                                    rev.rating >= star ? "text-yellow-400" : "text-gray-300"
                                  }`}
                                >
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                          {rev.comment && <p className="text-gray-700">{rev.comment}</p>}
                          {rev.adminReply && rev.adminReply.text && (
                            <div className="mt-2 border-l-4 border-yellow-400 pl-2 text-xs text-gray-800 bg-yellow-50 rounded-r">
                              <p className="font-semibold mb-0.5">YumYard Restaurant</p>
                              <p>{rev.adminReply.text}</p>
                            </div>
                          )}
                          <p className="mt-1 text-[11px] text-gray-500">
                            {new Date(rev.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  <form
                    onSubmit={handleSubmitReview}
                    className="mt-2 space-y-2 bg-yellow-50 border border-yellow-100 rounded-lg p-3"
                  >
                    <p className="text-sm font-semibold text-gray-800">Write a review</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={newReview.userName}
                        onChange={(e) =>
                          setNewReview({ ...newReview, userName: e.target.value })
                        }
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="Your name"
                      />
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewReview({ ...newReview, rating: star })}
                            className={`text-lg ${
                              newReview.rating >= star
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea
                      rows="3"
                      value={newReview.comment}
                      onChange={(e) =>
                        setNewReview({ ...newReview, comment: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      placeholder="Share your experience (optional)"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-yellow-500 text-white rounded-full text-sm font-semibold hover:bg-yellow-600 transition"
                      >
                        Submit Review
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
  </div>
  );
};

export default CustomerMenu;
