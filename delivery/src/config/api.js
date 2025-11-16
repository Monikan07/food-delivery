// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:7000';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: `${API_BASE_URL}/api/auth/login`,
  REGISTER: `${API_BASE_URL}/api/auth/register/partner`,
  
  // Delivery
  DELIVERY_PENDING: `${API_BASE_URL}/api/delivery/pending`,
  DELIVERY_MY: `${API_BASE_URL}/api/delivery/my`,
  DELIVERY_CLAIM: (id) => `${API_BASE_URL}/api/delivery/claim/${id}`,
  DELIVERY_STATUS: (id) => `${API_BASE_URL}/api/delivery/status/${id}`,
  
  // Menu
  MENU: `${API_BASE_URL}/api/menu`,
  
  // Orders
  ORDERS: `${API_BASE_URL}/api/orders`,
  
  // User
  USER: `${API_BASE_URL}/api/user`,
  USER_ME: `${API_BASE_URL}/api/user/me`,
  USER_UPDATE: `${API_BASE_URL}/api/user/me`,
  USER_PASSWORD: `${API_BASE_URL}/api/user/password`,
};

export default API_BASE_URL;


