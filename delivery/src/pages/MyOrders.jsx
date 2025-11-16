import React, { useEffect, useState } from 'react';
import { API_ENDPOINTS } from '../config/api';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const load = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetch(API_ENDPOINTS.DELIVERY_MY, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.msg || 'Failed to load my orders');
      setOrders(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (token) load(); }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(API_ENDPOINTS.DELIVERY_STATUS(id), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.msg || 'Failed to update status');
      // Refresh list
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      'Picked up': 'badge-primary',
      'Out for Delivery': 'badge-warning',
      'Delivered': 'badge-success',
    };
    return statusMap[status] || 'badge-primary';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 via-white to-primary-50">
      <div className="container-custom section mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-primary-700 mb-2">My Orders</h2>
            <p className="text-gray-600">
              Manage your delivery orders
            </p>
          </div>
          <button 
            onClick={load} 
            className="btn btn-secondary"
          >
            🔄 Refresh
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-6">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}
        
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mb-4"></div>
              <p className="text-gray-600">Loading your orders...</p>
            </div>
          </div>
        )}
      </div>

      {!loading && (
        <div className="space-y-4">
          {orders.map(order => (
            <div 
              key={order._id} 
              className="card-hover animate-fade-in"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center text-2xl shadow-soft">
                    🚚
                  </div>
                  <div>
                    <p className="font-bold text-lg text-gray-800 mb-1">
                      Order #{order._id.slice(-6).toUpperCase()}
                    </p>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>
                        <span className="font-semibold text-gray-700">Restaurant:</span>{' '}
                        YumYard
                      </p>
                      <p>
                        <span className="font-semibold text-gray-700">Status:</span>{' '}
                        <span className={`badge ${getStatusBadge(order.status)}`}>
                          {order.status}
                        </span>
                      </p>
                      {order.address && (
                        <p>
                          <span className="font-semibold text-gray-700">Address:</span>{' '}
                          <span className="break-words">{order.address}</span>
                        </p>
                      )}

                      {/* Sensitive details only after pickup */}
                      {['Picked up', 'Out for Delivery', 'Delivered'].includes(order.status) && (
                        <>
                          {order.customerName && (
                            <p>
                              <span className="font-semibold text-gray-700">Customer:</span>{' '}
                              {order.customerName}
                            </p>
                          )}
                          {order.customerPhone && (
                            <p>
                              <span className="font-semibold text-gray-700">Phone:</span>{' '}
                              {order.customerPhone}
                            </p>
                          )}
                          {order.paymentStatus && (
                            <p>
                              <span className="font-semibold text-gray-700">Payment:</span>{' '}
                              {order.paymentStatus}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {order.status === 'Picked up' && (
                    <button 
                      onClick={()=>updateStatus(order._id,'Out for Delivery')} 
                      className="btn btn-secondary"
                    >
                      Out for Delivery
                    </button>
                  )}
                  {(order.status === 'Picked up' || order.status === 'Out for Delivery') && (
                    <button 
                      onClick={()=>updateStatus(order._id,'Delivered')} 
                      className="btn btn-success"
                    >
                      ✓ Mark as Delivered
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {orders.length === 0 && (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No active orders</h3>
              <p className="text-gray-600">You don't have any assigned orders at the moment</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
