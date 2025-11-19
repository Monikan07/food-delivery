import React, { useEffect, useState } from 'react';
import { dashboardAPI } from '../../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalOrders: 0,
    ordersCleared: 0,
    ordersNeedDelivery: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await dashboardAPI.getStats();
        setStats(data || {});
        setError(null);
      } catch (err) {
        console.error('Error loading dashboard stats:', err);
        setError(err.message || 'Failed to load dashboard stats.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-yellow-400 py-5 mb-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">Admin Dashboard</h1>
      </div>

      <div className="px-6 pb-10">
        {loading && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-xl">Loading dashboard...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-red-600 text-xl">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-2">Total Customers</h2>
              <p className="text-3xl font-bold text-gray-900">{stats.totalCustomers ?? 0}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-2">Total Orders</h2>
              <p className="text-3xl font-bold text-gray-900">{stats.totalOrders ?? 0}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-2">Orders Cleared (Delivered)</h2>
              <p className="text-3xl font-bold text-gray-900">{stats.ordersCleared ?? 0}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-2">Orders Need to be Delivered</h2>
              <p className="text-3xl font-bold text-gray-900">{stats.ordersNeedDelivery ?? 0}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-2">Total Revenue</h2>
              <p className="text-3xl font-bold text-green-700">
                ₹{Number(stats.totalRevenue || 0).toFixed(2)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Cancelled orders are treated as refunded and are not included.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
