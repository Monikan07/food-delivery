import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/customer/Navbar.jsx";
import { useToast } from "../../components/common/ToastProvider.jsx";

function readCart() {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
}

const CustomerCheckout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(readCart());
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [profile, setProfile] = useState({ name: "", phone: "", address: "" });
  const [customerUser, setCustomerUser] = useState(null);
  const { showToast } = useToast();

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Load saved shipping/profile details (per-customer, shared with ProfilePage)
  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem('customerUser') || 'null');
      if (u) {
        setCustomerUser(u);
        const key = u.email ? `profile_${u.email}` : 'profile';
        const data = JSON.parse(localStorage.getItem(key) || 'null');
        if (data) setProfile(data);
      } else {
        const fallback = JSON.parse(localStorage.getItem('profile') || 'null');
        if (fallback) setProfile(fallback);
      }
    } catch {}
  }, []);

  const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white font-sans">
        <Navbar />
        <div className="max-w-3xl mx-auto py-16 px-6 text-center">
          <h2 className="text-3xl font-bold text-yellow-700 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Add some tasty items before proceeding to checkout.</p>
          <button
            onClick={() => navigate("/customer-menu")}
            className="px-6 py-3 bg-yellow-500 text-white rounded-full font-semibold hover:bg-yellow-600 transition"
          >
            Browse Menu 🍽
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF7] font-sans">
      <Navbar />

      <div className="max-w-5xl mx-auto py-10 px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-yellow-700 mb-6">
          Checkout Details
        </h2>

        {/* Product table */}
        <div className="bg-white rounded-xl shadow-md border border-yellow-100 overflow-hidden mb-6">
          <div className="grid grid-cols-4 bg-yellow-100 text-yellow-900 font-semibold text-sm md:text-base px-4 py-3">
            <span>Product</span>
            <span className="text-center">Quantity</span>
            <span className="text-center">Price</span>
            <span className="text-right">Total</span>
          </div>

          {cart.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-4 items-center px-4 py-4 border-t border-yellow-50 text-sm md:text-base"
            >
              {/* Product */}
              <div className="flex items-center gap-3">
                <img
                  src={
                    item.image ||
                    `https://via.placeholder.com/80x80?text=${encodeURIComponent(
                      item.name || "Food"
                    )}`
                  }
                  alt={item.name}
                  className="w-14 h-14 rounded-lg object-cover border border-yellow-200"
                />
                <div>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                </div>
              </div>

              {/* Quantity */}
              <div className="text-center font-medium text-gray-700">
                {item.qty}
              </div>

              {/* Price */}
              <div className="text-center text-gray-700">
                ₹{item.price.toFixed ? item.price.toFixed(1) : item.price}
              </div>

              {/* Line total */}
              <div className="text-right font-semibold text-yellow-700">
                ₹{(item.price * item.qty).toFixed(1)}
              </div>
            </div>
          ))}
        </div>

        {/* Quantity & total bar */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-yellow-50 border border-yellow-100 rounded-xl px-6 py-4 mb-8 gap-3">
          <p className="flex items-center gap-2 text-gray-700 font-medium">
            <span role="img" aria-label="cart">
              🛒
            </span>
            Quantity: {totalItems}
          </p>
          <p className="flex items-center gap-2 text-yellow-800 text-lg font-semibold">
            <span role="img" aria-label="money">
              💰
            </span>
            Total Amount: <span className="font-bold">₹{total.toFixed(1)}</span>
          </p>
        </div>

        {/* Shipping details */}
        <div className="bg-white rounded-xl shadow-md border border-yellow-100 mb-6">
          <div className="flex justify-between items-center px-6 py-4 border-b border-yellow-50">
            <h3 className="text-lg font-semibold text-gray-800">Shipping Details</h3>
            <button
              type="button"
              className="text-sm font-medium text-yellow-600 hover:text-yellow-700"
              onClick={() => navigate('/customer-profile')}
            >
              Edit
            </button>
          </div>
          <div className="px-6 py-4 text-gray-700 flex items-start gap-2">
            <span role="img" aria-label="home" className="mt-1">
              🏡
            </span>
            <div>
              <p className="font-semibold">
                {profile.address || "Add address"}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {profile.name || customerUser?.email || "Name"}
                {profile.phone ? ` • ${profile.phone}` : ""}
              </p>
            </div>
          </div>
        </div>

        {/* Payment options */}
        <div className="bg-white rounded-xl shadow-md border border-yellow-100 mb-8">
          <div className="px-6 py-4 border-b border-yellow-50">
            <h3 className="text-lg font-semibold text-gray-800">Payment Options</h3>
          </div>
          <div className="px-6 py-4">
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="upi">UPI</option>
              <option value="card">Credit / Debit Card</option>
              <option value="netbanking">Netbanking</option>
              <option value="wallet">Wallet</option>
              <option value="paylater">Pay Later</option>
              <option value="cod">Cash on Delivery</option>
            </select>
          </div>
        </div>

        {/* Place order button */}
        <div className="flex justify-center md:justify-start">
          <button
            onClick={() => {
              if (!paymentMethod) {
                showToast('Please select a payment method.', 'warning');
                return;
              }
              // Require address for all orders
              let prof = {};
            let userEmail = '';
              try {
                const u = JSON.parse(localStorage.getItem('customerUser') || 'null');
                userEmail = u?.email || '';
                const key = u?.email ? `profile_${u.email}` : 'profile';
                prof = JSON.parse(localStorage.getItem(key) || 'null') || {};
              } catch {
                prof = {};
              }
              const address = prof.address || '';
              const customerName = prof.name || '';
              const customerPhone = prof.phone || '';

              if (!address) {
                showToast('Please add your shipping address in Profile before placing an order.', 'warning');
                navigate('/customer-profile');
                return;
              }

              // If COD, place order directly without going to payment page
              if (paymentMethod === 'cod') {
                try {
                  const paymentStatus = 'Cash on Delivery (Not paid yet)';
                  const payload = { items: cart, total, paymentMethod: 'cod', paymentStatus, address, customerName, customerPhone, customerEmail: userEmail };

                  // Send to backend to persist in MongoDB
                  try {
                    fetch('http://localhost:7000/api/customer-orders', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(payload),
                    }).catch(() => {});
                  } catch {}

                  // Mirror to localStorage so Orders page continues to work
                  const order = { id: Date.now(), date: new Date().toISOString(), customerEmail: userEmail, ...payload };
                  const existing = JSON.parse(localStorage.getItem('orders') || '[]');
                  const next = Array.isArray(existing) ? [...existing, order] : [order];
                  localStorage.setItem('orders', JSON.stringify(next));
                } catch {}

                // Clear cart and go to orders page
                setCart([]);
                try { localStorage.removeItem('cart'); } catch {}
                navigate('/customer-orders');
                return;
              }

              // For online methods, redirect to dedicated payment page with chosen method
              navigate(`/customer-payment?method=${encodeURIComponent(paymentMethod)}`);
            }}
            className="w-full md:w-64 py-3 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold text-lg shadow-md hover:shadow-lg hover:brightness-110 transition-all duration-300"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerCheckout;
