import React from 'react';

// Dummy data for pending orders
const pendingOrders = [
  { id: 1, food: 'Chhole Bhature', customer: 'P. Pradeepkumar', address: '18-4/9 St. ...', payment: 'cod' },
  { id: 2, food: 'Biryani', customer: 'P. Pradeepkumar S', address: '18-4/9 St. ...', payment: 'bank' },
];

const OrderCard = ({ order }) => (
  <div className="flex justify-between items-center p-4 bg-white shadow-lg rounded-lg mb-4 hover:shadow-xl transition duration-300 border-l-4 border-yellow-500">
    <div className="flex items-center space-x-4">
      <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center text-gray-500 text-xs">
        Food Pic
      </div>
      <div className="text-sm">
        <p className="font-bold text-gray-800">{order.food} (ID: #{order.id})</p>
        <p className="text-xs text-gray-500 mt-1">
          <span className="font-semibold text-gray-600">Customer:</span> {order.customer}<br />
          <span className="font-semibold text-gray-600">Payment:</span> <span className={`${order.payment === 'cod' ? 'text-red-600 font-bold' : 'text-green-600 font-bold'}`}>{order.payment.toUpperCase()}</span>
        </p>
      </div>
    </div>
    <button className="px-6 py-2 bg-green-500 text-white font-semibold rounded-full shadow-md hover:bg-green-600 transition duration-150">
      Pick Order
    </button>
  </div>
);

const Orders = () => {
  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-700">Orders for Pickup ({pendingOrders.length})</h2>
        <input
          type="text"
          placeholder="Search Location"
          className="p-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
        />
      </div>
      
      <div className="space-y-4">
        {pendingOrders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
        
        <div className="p-4 bg-gray-200 rounded-lg text-center text-gray-500">
          No more orders currently.
        </div>
      </div>
    </div>
  );
};

export default Orders;