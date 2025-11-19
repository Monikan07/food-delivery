const API_BASE_URL = 'http://localhost:7000/api';

// Helper function to get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

// Helper function to make API requests
const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    ...options.headers,
  };

  // Add auth token if available
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Don't set Content-Type for FormData (browser will set it with boundary)
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    // Handle network errors
    if (!response.ok && response.status === 0) {
      throw new Error('Cannot connect to server. Make sure the backend is running on port 7000.');
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.msg || data.error || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    // If it's a network error, provide a helpful message
    if (error.message.includes('Failed to fetch') || error.message.includes('ERR_CONNECTION_REFUSED')) {
      throw new Error('Cannot connect to server. Please make sure the backend server is running on port 7000.');
    }
    throw error;
  }
};

// Menu API functions
export const menuAPI = {
  // Get all menu items (public)
  getAllMenuItems: async () => {
    return apiRequest('/menu/public');
  },

  // Get menu items for restaurant owner (protected)
  getRestaurantMenuItems: async () => {
    return apiRequest('/menu/owner');
  },

  // Add new menu item (JSON body)
  addMenuItem: async (formData) => {
    const payload = {
      name: formData.name,
      description: formData.description || '',
      price: formData.price,
      tags: formData.tags || '',
      image: formData.image || '',
      isAvailable: formData.availability === 'Available',
    };

    return apiRequest('/menu', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // Update menu item (JSON body)
  updateMenuItem: async (id, formData) => {
    const payload = {
      name: formData.name,
      description: formData.description || '',
      price: formData.price,
      tags: formData.tags || '',
      image: formData.image || '',
      isAvailable: formData.availability === 'Available',
    };

    return apiRequest(`/menu/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  // Delete menu item
  deleteMenuItem: async (id) => {
    return apiRequest(`/menu/${id}`, {
      method: 'DELETE',
    });
  },

  // Get single menu item
  getMenuItemById: async (id) => {
    return apiRequest(`/menu/${id}`);
  },
};

// Auth API functions
export const authAPI = {
  login: async (email, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  register: async (userData) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  // Customer signup with OTP via email
  signupWithOtp: async (name, email, password) =>
    apiRequest('/auth/register/customer-otp', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),

  verifyOtp: async (email, otp) =>
    apiRequest('/auth/verify/customer-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    }),
};

// Order API functions
export const orderAPI = {
  // Create new order
  createOrder: async (orderData) => {
    return apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  // Get all orders
  getAllOrders: async () => {
    // Use customer-orders endpoint so owners can see placed customer orders
    return apiRequest('/customer-orders');
  },

  // Update order status
  updateOrderStatus: async (orderId, status) => {
    return apiRequest(`/customer-orders/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },
};

// Review API functions
export const reviewAPI = {
  // Create new review
  createReview: async (reviewData) => {
    return apiRequest('/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
  },

  // Get all reviews
  getAllReviews: async () => {
    return apiRequest('/reviews/all');
  },

  // Get reviews by menu item
  getReviewsByMenuItem: async (menuItemId) => {
    return apiRequest(`/reviews/menu-item/${menuItemId}`);
  },

  // Get review statistics
  getReviewStats: async (menuItemId) => {
    return apiRequest(`/reviews/stats/${menuItemId}`);
  },

  // Delete review
  deleteReview: async (reviewId) => {
    return apiRequest(`/reviews/${reviewId}`, {
      method: 'DELETE',
    });
  },

  // Like review
  likeReview: async (reviewId) => {
    return apiRequest(`/reviews/${reviewId}/like`, {
      method: 'POST',
    });
  },

  // Reply to review
  replyToReview: async (reviewId, text) => {
    return apiRequest(`/reviews/${reviewId}/reply`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  },
};

// Dashboard API functions
export const dashboardAPI = {
  getStats: async () => {
    return apiRequest('/dashboard/stats');
  },
};

export default { menuAPI, authAPI, orderAPI, reviewAPI, dashboardAPI };

