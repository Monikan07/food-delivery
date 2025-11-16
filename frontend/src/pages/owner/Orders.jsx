import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { orderAPI } from '../../services/api';
import { useToast } from '../../components/common/ToastProvider.jsx';

const Orders = () => {
  const location = useLocation();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(null);
  const { showToast } = useToast();

  const filters = ['All', 'Pending', 'Preparing', 'Prepared', 'Out for Delivery', 'Delivered', 'Cancelled'];

  const loadOrders = useCallback(async () => {
    try {
      setLoading(true);
      const ordersData = await orderAPI.getAllOrders();
      setOrders(ordersData);
      setError(null);
    } catch (err) {
      console.error('Error loading orders:', err);
      setError('Failed to load orders. Please try again.');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [location.pathname, location.search, loadOrders]);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      setUpdatingStatus(orderId);
      await orderAPI.updateOrderStatus(orderId, newStatus);
      // Reload orders after update
      await loadOrders();
      showToast('Order status updated successfully!', 'success');
    } catch (err) {
      console.error('Error updating order status:', err);
      showToast(err.message || 'Failed to update order status.', 'error');
    } finally {
      setUpdatingStatus(null);
    }
  };

  const toggleShippingDetails = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  // Use one card per CustomerOrder document and render its items inside.
  const transformedOrders = (orders || []).map((order) => ({
    orderId: order._id,
    id: order._id,
    items: Array.isArray(order.items) ? order.items : [],
    status: order.status || 'Pending', // live status from CustomerOrder
    orderedBy: order.customerName || 'Customer',
    deliveryPartnerName: order.deliveryPartnerName || '',
    totalAmount: Number(order.total) || 0,
    paymentMode: order.paymentMethod ? order.paymentMethod.toUpperCase() : 'UNKNOWN',
    deliveryAddress: order.address || '',
    createdAt: order.createdAt,
    paymentStatus: order.paymentStatus || '',
  }));

  const filteredOrders = selectedFilter === 'All'
    ? transformedOrders
    : transformedOrders.filter(order => order.status === selectedFilter);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-yellow-400 py-5 mb-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">Your Orders</h1>
      </div>

      {/* Filters */}
      <div className="px-6 mb-6">
        <span className="text-gray-700 font-semibold mr-4">Filters:</span>
        <div className="flex flex-wrap gap-2 mt-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                selectedFilter === filter
                  ? filter === 'Pending'
                    ? 'bg-yellow-400 text-gray-800'
                    : filter === 'All'
                    ? 'bg-gray-300 text-gray-800'
                    : 'bg-gray-300 text-gray-800'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      {loading && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-xl">Loading orders...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-12">
          <p className="text-red-600 text-xl">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="px-6 pb-6 space-y-6">
          {filteredOrders.map((order) => {
            const firstItem = order.items[0] || {};
            const imageUrl = firstItem.image
              ? (firstItem.image.startsWith('http') ? firstItem.image : `http://localhost:7000${firstItem.image}`)
              : '';

            return (
              <div
                key={order.id}
                className="bg-white border border-gray-200 rounded-lg shadow-md p-6 flex flex-col md:flex-row gap-6"
              >
                {/* Food Image */}
                <div className="w-32 h-32 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={imageUrl || `https://via.placeholder.com/200x200?text=${encodeURIComponent(order.foodName)}`}
                    alt={firstItem.name || 'Order'}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/200x200?text=${encodeURIComponent(order.foodName)}`;
                    }}
                  />
                </div>

                {/* Order Details */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Order #{order.orderId}</h3>

                  {/* List all items of this order */}
                  <div className="mb-3 space-y-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="text-gray-700">
                        <span className="font-semibold">{item.name}</span>{' '}
                        <span className="text-sm text-gray-500">
                          (₹{Number(item.price || 0).toFixed(1)} × {Number(item.qty || 1)})
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Status Badge */}
                  <div className="mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                      order.status === 'Prepared' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'Out for Delivery' ? 'bg-purple-100 text-purple-700' :
                      order.status === 'Preparing' ? 'bg-yellow-100 text-yellow-700' :
                      order.status === 'Out of Stock' ? 'bg-red-100 text-red-700' :
                      order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      Status: {order.status}
                    </span>
                  </div>

                  {/* Order Details */}
                  <div className="mb-4">
                    <button
                      onClick={() => toggleShippingDetails(order.id)}
                      className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-500 text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 transition-colors"
                    >
                      Order Details
                    </button>
                    {expandedOrder === order.id && (
                      <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                        <p className="text-gray-700 mb-1">
                          <span className="font-semibold">Customer:</span> {order.orderedBy}
                        </p>
                        {order.deliveryPartnerName && (
                          <p className="text-gray-700 mb-1">
                            <span className="font-semibold">Delivery Partner:</span> {order.deliveryPartnerName}
                          </p>
                        )}
                        <p className="text-gray-700 mb-1">
                          <span className="font-semibold">Live Status:</span> {order.status}
                        </p>
                        <p className="text-gray-700 mb-1">
                          <span className="font-semibold">Total Amount:</span> ₹{order.totalAmount.toFixed(1)}
                        </p>
                        <p className="text-gray-700 mb-1">
                          <span className="font-semibold">Payment Mode:</span> {order.paymentMode}
                        </p>
                        {order.paymentStatus && (
                          <p className="text-gray-700 mb-1">
                            <span className="font-semibold">Payment Status:</span> {order.paymentStatus}
                          </p>
                        )}
                        <p className="text-gray-700">
                          <span className="font-semibold">Delivery Address:</span> {order.deliveryAddress}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons - Status Update (hidden for cancelled orders) */}
                {order.status !== 'Cancelled' && (
                  <div className="flex flex-col gap-3 justify-center min-w-[200px]">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order.orderId, e.target.value)}
                      disabled={updatingStatus === order.orderId}
                      className="px-4 py-2 rounded-full border border-gray-300 bg-white text-gray-800 text-sm font-semibold shadow-sm hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Prepared">Prepared</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                    {updatingStatus === order.orderId && (
                      <p className="text-sm text-gray-600 text-center">Updating...</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {!loading && !error && filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-xl">No orders found for the selected filter.</p>
        </div>
      )}
    </div>
  );
};

export default Orders;

