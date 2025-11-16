import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/customer/Navbar.jsx";

function readCart() {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
}

export default function Cart() {
  const [cart, setCart] = useState(readCart());
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function updateQty(id, delta) {
    const next = cart
      .map((c) => (c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c))
      .filter((c) => c.qty > 0);
    setCart(next);
  }

  function removeItem(id) {
    setCart(cart.filter((c) => c.id !== id));
  }

  const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-orange-50/40 to-white font-sans">
      <Navbar />
      <div className="px-6 md:px-12 py-10">
        {/* Header Bar */}
        <div className="flex flex-wrap justify-between items-center mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-yellow-500 uppercase mb-1">
              Your order bag
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-yellow-700 drop-shadow-sm">
              My Cart
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <div className="inline-flex items-center gap-2 text-sm font-semibold bg-yellow-100/70 text-yellow-800 px-4 py-2 rounded-full shadow-sm">
              <span className="text-lg">🛒</span>
              <span>{totalItems} item{totalItems === 1 ? "" : "s"}</span>
            </div>
          </div>
        </div>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <div className="flex justify-center py-20">
            <div className="max-w-xl w-full bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-yellow-100/70 px-8 py-10 text-center flex flex-col items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 text-yellow-600 text-2xl mb-2">
                🛒
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Your cart is empty</h3>
              <p className="text-sm text-gray-600 max-w-md">
                You haven&apos;t added anything yet. Explore the menu and fill your cart with your favourite YumYard dishes.
              </p>
              <button
                onClick={() => navigate("/customer-menu")}
                className="mt-2 px-8 py-3 bg-yellow-500 text-white rounded-full font-semibold hover:bg-yellow-600 shadow-md hover:shadow-lg transition-all duration-300"
              >
                Browse Menu 🍽
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {/* Left Section - Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row justify-between items-center bg-white/95 backdrop-blur-sm shadow-md rounded-2xl p-4 md:p-5 border border-yellow-100/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="flex items-center gap-4 md:gap-5 w-full sm:w-auto">
                    <img
                      src={
                        item.image ||
                        `https://via.placeholder.com/200x200?text=${encodeURIComponent(
                          item.name || "Food"
                        )}`
                      }
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover border-2 border-yellow-300"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/200x200?text=${encodeURIComponent(
                          item.name || "Food"
                        )}`;
                      }}
                    />
                    <div>
                      <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-xs md:text-sm max-w-sm line-clamp-2">
                        {item.desc}
                      </p>
                      <p className="mt-1 font-bold text-yellow-700 text-sm md:text-base">
                        ₹{item.price}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 mt-4 sm:mt-0">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center bg-yellow-100 text-yellow-700 rounded-full font-bold hover:bg-yellow-200 transition"
                    >
                      −
                    </button>
                    <span className="text-lg font-semibold">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, +1)}
                      className="w-8 h-8 flex items-center justify-center bg-yellow-100 text-yellow-700 rounded-full font-bold hover:bg-yellow-200 transition"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-3 text-red-500 hover:text-red-600 transition-transform transform hover:scale-110"
                      title="Remove item"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Section - Checkout Summary */}
            <aside className="bg-white/95 backdrop-blur-sm shadow-xl rounded-2xl p-0 border border-yellow-100/80 h-fit sticky top-24 overflow-hidden">
              <div className="px-6 md:px-7 py-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🧾</span>
                  <h3 className="text-xl font-bold">Checkout Details</h3>
                </div>
              </div>
              <div className="px-6 md:px-7 py-4 space-y-2 text-gray-700 text-sm md:text-base">
                <p className="flex justify-between">
                  <span className="font-semibold">Subtotal</span>
                  <span>₹{subtotal}</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-semibold">Tax (5%)</span>
                  <span>₹{tax}</span>
                </p>
                <p className="flex justify-between text-lg font-semibold border-t pt-3 mt-2">
                  <span>Total</span>
                  <span className="text-yellow-700 font-extrabold">₹{total}</span>
                </p>
              </div>

              <div className="px-6 md:px-7 pb-5">
                <button
                  onClick={() => navigate("/customer-checkout")}
                  className="w-full mt-2 py-3 bg-yellow-500 text-white font-semibold rounded-full hover:bg-yellow-600 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Proceed to Checkout →
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
