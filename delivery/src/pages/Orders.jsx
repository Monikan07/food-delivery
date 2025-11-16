import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { API_ENDPOINTS } from '../config/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [params] = useSearchParams();

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const filtered = useMemo(() => {
    if (!query) return orders;
    const q = query.toLowerCase();
    return orders.filter(o =>
      (o.restaurantId?.restaurantName || '').toLowerCase().includes(q) ||
      (o._id || '').toLowerCase().includes(q) ||
      (o.address || '').toLowerCase().includes(q)
    );
  }, [orders, query]);

  const fetchPending = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetch(API_ENDPOINTS.DELIVERY_PENDING, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.msg || 'Failed to load orders');
      setOrders(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  // Load initial data and sync query from URL (?q=...)
  useEffect(() => {
    if (!token) return;
    fetchPending();
    const initial = params.get('q') || '';
    if (initial) setQuery(initial);
  }, [token, params]);

  const claim = async (id) => {
    try {
      const res = await fetch(API_ENDPOINTS.DELIVERY_CLAIM(id), {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.msg || 'Failed to claim order');
      // Remove from pending list when claimed
      setOrders(prev => prev.filter(o => o._id !== id));
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 via-white to-primary-50">
      <div className="container-custom section mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-bold text-primary-700 mb-2">Orders for Pickup</h2>
            <p className="text-gray-600">
              {orders.length} {orders.length === 1 ? 'order' : 'orders'} available
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={query}
              onChange={(e)=>setQuery(e.target.value)}
              placeholder="Search by restaurant or order ID..."
              className="input flex-1 min-w-[200px]"
            />
            <button 
              onClick={fetchPending} 
              className="btn btn-primary whitespace-nowrap"
            >
              Refresh
            </button>
          </div>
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
              <p className="text-gray-600">Loading orders...</p>
            </div>
          </div>
        )}
      </div>

      {!loading && (
        <div className="space-y-4">
          {filtered.map((order) => (
            <div 
              key={order._id} 
              className="card-hover animate-fade-in"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center text-2xl shadow-soft">
                    📦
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
                        <span className="badge badge-primary">{order.status}</span>
                      </p>
                      {order.address && (
                        <p>
                          <span className="font-semibold text-gray-700">Address:</span>{' '}
                          <span className="break-words">{order.address}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={()=>claim(order._id)} 
                  className="btn btn-success whitespace-nowrap"
                >
                  Pick Order
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No orders available</h3>
              <p className="text-gray-600">Check back later for new pickup orders</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Orders;
