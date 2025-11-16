// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../Components/Navbar";

// export default function Checkout() {
//   const navigate = useNavigate();

//   const [cart] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("cart") || "[]");
//     } catch {
//       return [];
//     }
//   });

//   const [address, setAddress] = useState("Snackoyopedia, Bengaluru");
//   const [payment, setPayment] = useState("UPI");

//   const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
//   const total = subtotal + Math.round(subtotal * 0.05);

//   const getImagePath = (name) => {
//     const lower = name.toLowerCase();
//     if (lower.includes("egg")) return "/images/Eggbiryani.jpg";
//     if (lower.includes("paneer")) return "/images/paneer.jpg";
//     if (lower.includes("chicken")) return "/images/chicken.jpg";
//     if (lower.includes("chef")) return "/images/chef-logo.png";
//     return "/images/Eggbiryani.jpg";
//   };


//   return (
//     <div className="checkout-page">
//       <div className="checkout-container">
//         <h2>Checkout Details</h2>

//         <table className="checkout-table">
//           <thead>
//             <tr>
//               <th>Product</th>
//               <th>Quantity</th>
//               <th>Price</th>
//               <th>Total</th>
//             </tr>
//           </thead>
//           <tbody>
//             {cart.map((item) => (
//               <tr key={item.id}>
//                 <td>
//                   <div className="product-cell">
//                     <img
//                       src={item.image || getImagePath(item.name)}
//                       alt={item.name}
//                     />
//                     <span>{item.name}</span>
//                   </div>
//                 </td>
//                 <td>{item.qty}</td>
//                 <td>₹{item.price.toFixed(1)}</td>
//                 <td>₹{(item.price * item.qty).toFixed(1)}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <div className="checkout-summary-section">
//           <p>🛒 <strong>Quantity:</strong> {cart.reduce((s, i) => s + i.qty, 0)}</p>
//           <p>💰 <strong>Total Amount:</strong> ₹{total.toFixed(1)}</p>
//         </div>

//         <div className="shipping-section">
//           <h4>Shipping Details</h4>
//           <p>🏠 {address}</p>
//         </div>

//         <div className="payment-section">
//           <h4>Payment Options</h4>
//           <select value={payment} onChange={(e) => setPayment(e.target.value)}>
//             <option>UPI</option>
//             <option>Cash on Delivery</option>
//             <option>Card</option>
//             <option>Net Banking</option>
//           </select>
//         </div>

//         {/* Redirect to Payment Page */}
//         <button
//           className="place-order-btn"
//           onClick={() => navigate("/payment")}
//         >
//           Place Order
//         </button>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Payment from "./Payment";
import burgerImg from "../assets/Burger.jpg";
import paneerImg from "../assets/Chilli panner.jpg";
import pizzaImg from "../assets/Pizza.jpg";
import sandwichImg from "../assets/Sandwich.jpg";
import manchurianImg from "../assets/Veg manchurian.jpg";
import friedRiceImg from "../assets/veg friedrice.jpg";
import hakkaNoodlesImg from "../assets/veghakka noodles.jpg";
import fallbackFood from "../assets/foodplate.jpg";

export default function Checkout() {
  const navigate = useNavigate();

  const [cart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart") || "[]");
    } catch {
      return [];
    }
  });

  const [profile, setProfile] = useState({ name: "", phone: "", address: "" });
  const [customerUser, setCustomerUser] = useState(null);
  const [address, setAddress] = useState("Snackoyopedia, Bengaluru");
  const [payment, setPayment] = useState("UPI");
  const [shippingOpen, setShippingOpen] = useState(false);
  const methodMap = {
    UPI: 'upi',
    Card: 'card',
    'Net Banking': 'netbanking',
    Wallet: 'wallet',
    'Cash on Delivery': 'paylater'
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal + Math.round(subtotal * 0.05);

  const getImagePath = (name = "") => {
    const lower = String(name).toLowerCase();
    if (lower.includes("burger")) return burgerImg;
    if (lower.includes("paneer")) return paneerImg;
    if (lower.includes("pizza")) return pizzaImg;
    if (lower.includes("sandwich")) return sandwichImg;
    if (lower.includes("manchurian")) return manchurianImg;
    if (lower.includes("fried")) return friedRiceImg;
    if (lower.includes("hakka") || lower.includes("noodle")) return hakkaNoodlesImg;
    return fallbackFood;
  };

  // Load logged-in customer and email-scoped profile (same pattern as Payment.jsx)
  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("customerUser") || "null");
      if (u) setCustomerUser(u);
    } catch {}
  }, []);

  useEffect(() => {
    const email = customerUser?.email;
    const key = email ? `profile_${email}` : "profile";
    try {
      const prof = JSON.parse(localStorage.getItem(key) || "null");
      if (prof) {
        setProfile({
          name: prof.name || "",
          phone: prof.phone || "",
          address: prof.address || "",
        });
        if (prof.address) setAddress(prof.address);
      }
    } catch {}
  }, [customerUser?.email]);

  const handlePaymentSuccess = () => {};

  function handleProfileChange(e) {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
  }

  function handleShippingSave(e) {
    e.preventDefault();
    try {
      const email = customerUser?.email;
      const key = email ? `profile_${email}` : "profile";
      localStorage.setItem(key, JSON.stringify(profile));
      if (profile.address) setAddress(profile.address);
    } catch {}

    setShippingOpen(false);
    navigate(`/payment?method=${encodeURIComponent(methodMap[payment] || 'card')}`);
  }

  function createAndGo() {
    navigate(`/payment?method=${encodeURIComponent(methodMap[payment] || 'card')}`);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white font-sans">
      {/* Navbar */}
      <Navbar />

      <div className="max-w-6xl mx-auto py-10 px-6 md:px-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-400 flex items-center justify-center shadow">
            🍽
          </div>
          <h2 className="text-3xl font-extrabold text-gray-800">Checkout Details</h2>
        </div>

        {/* 🛒 Cart Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-gray-200 rounded-lg shadow-md">
            <thead className="bg-yellow-100">
              <tr>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Quantity</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} className="border-t border-gray-200 hover:bg-yellow-50 transition">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.img || item.image || getImagePath(item.name)}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg border"
                        loading="lazy"
                      />
                      <span className="font-medium text-gray-700">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{item.qty}</td>
                  <td className="py-3 px-4">₹{item.price.toFixed(1)}</td>
                  <td className="py-3 px-4">₹{(item.price * item.qty).toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl shadow-lg border border-yellow-100">
          <p className="text-lg font-medium text-gray-700">
            🛒 Quantity: <span className="font-bold">{cart.reduce((s, i) => s + i.qty, 0)}</span>
          </p>
          <p className="text-lg font-medium text-gray-700">
            💰 Total Amount: <span className="font-bold">₹{total.toFixed(1)}</span>
          </p>
        </div>

        {/* Shipping */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md flex items-start justify-between">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Shipping Details</h4>
            <p className="text-gray-700 text-lg">🏠 {profile.address || address}</p>
          </div>
          <button
            type="button"
            onClick={() => setShippingOpen(true)}
            className="px-3 py-2 text-sm font-medium rounded-lg border border-gray-300 hover:bg-gray-50"
          >
            Edit
          </button>
        </div>

        {/* Payment */}
        <div className="mt-8 bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-yellow-100">
          <h4 className="text-xl font-semibold text-gray-800 mb-3">Payment Options</h4>
          <select
            value={payment}
            onChange={(e) => { setPayment(e.target.value); }}
            className="w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:ring-2 focus:ring-yellow-400 outline-none"
          >
            <option>UPI</option>
            <option>Cash on Delivery</option>
            <option>Card</option>
            <option>Net Banking</option>
            <option>Wallet</option>
          </select>
        </div>

        {/* Place Order Button */}
        <button
          onClick={() => {
            const hasAddress = (profile.address || address || '').trim().length > 0;
            if (hasAddress) {
              createAndGo();
            } else {
              setShippingOpen(true);
            }
          }}
          className="mt-8 w-full md:w-1/3 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition-transform duration-300 active:scale-[0.99]"
        >
          Place Order
        </button>

        {/* Payment preview removed; dedicated PaymentPage handles the flow now */}

        {/* Shipping Edit Modal */}
        {shippingOpen && (
          <div className="fixed inset-0 z-[9999]">
            <div className="absolute inset-0 bg-black/40" onClick={() => setShippingOpen(false)} />
            <div className="absolute inset-0 flex items-start justify-center pt-24 px-4">
              <div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Edit Shipping Details</h2>
                <form onSubmit={handleShippingSave} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      name="name"
                      value={profile.name}
                      onChange={handleProfileChange}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input
                      name="phone"
                      value={profile.phone}
                      onChange={handleProfileChange}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <textarea
                      name="address"
                      value={profile.address}
                      onChange={handleProfileChange}
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShippingOpen(false)}
                      className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-md bg-yellow-600 text-white font-medium hover:bg-yellow-700"
                    >
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


