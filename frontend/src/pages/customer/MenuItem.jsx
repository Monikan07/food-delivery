

import React, { useState, useEffect } from "react";
import products from "../data/products";
import { apiGet } from "../api/client";
import { useNavigate } from "react-router-dom";
import { Search, Star } from "lucide-react";
import Navbar from "../Components/Navbar"; // ✅ Import Navbar here

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
}

export default function MenuItems() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(getCart());
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(products);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await apiGet("/api/catalog");
        if (mounted && Array.isArray(data) && data.length) setItems(data);
      } catch {
        // keep local fallback
      }
    })();
    return () => { mounted = false; };
  }, []);

  // Hide any chicken items from the visible catalog
  const noChicken = items.filter((p) => !/chicken/i.test(p.name || ""));
  const filtered = noChicken.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  function addToCart(product) {
    const existing = cart.find((c) => c.id === product.id);
    let next;
    if (existing) {
      next = cart.map((c) =>
        c.id === product.id ? { ...c, qty: c.qty + 1 } : c
      );
    } else {
      next = [...cart, { ...product, qty: 1 }];
    }
    setCart(next);
    localStorage.setItem("cart", JSON.stringify(next));
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white font-sans">
      {/* 🧭 Navbar */}
      <Navbar />

      <div className="py-10 px-6 md:px-16">
        {/* 🔍 Search Box */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
          <div className="flex items-center w-full sm:w-96 bg-white rounded-full shadow-md px-4 py-2 border border-yellow-200 focus-within:ring-2 focus-within:ring-yellow-400">
            <Search size={18} className="text-yellow-600 mr-2" />
            <input
              type="text"
              placeholder="Search your favorite dish..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

          <div className="bg-yellow-100 text-yellow-800 text-sm font-semibold px-4 py-2 rounded-full shadow-sm">
            🍽️ Result Count: {filtered.length}
          </div>
        </div>

        {/* 🍛 Menu Grid */}
        {filtered.length === 0 ? (
          <div className="text-center text-gray-500 text-lg py-20">
            No dishes found. Try a different search 🔍
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border border-yellow-100 overflow-hidden flex flex-col"
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-48 object-cover"
                />

                <div className="flex flex-col justify-between flex-1 p-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      {p.name}
                    </h3>

                    <div className="flex items-center text-sm text-yellow-600 mb-2">
                      <Star size={14} color="#fbbf24" fill="#fbbf24" />
                      <span className="ml-1 font-medium">{p.rating}</span>
                    </div>

                    <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                      {p.desc}
                    </p>

                    <p className="text-sm text-gray-500">
                      🍴 <span className="font-medium">{p.restaurant}</span>
                    </p>
                  </div>

                  <div className="mt-4">
                    <button
                      onClick={() => addToCart(p)}
                      className="w-full py-2 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold hover:shadow-md hover:scale-[1.03] transition-transform duration-300"
                    >
                      Add to Cart • ₹{p.price}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 🛒 Floating Cart Shortcut */}
      {cart.length > 0 && (
        <button
          onClick={() => navigate("/cart")}
          className="fixed bottom-6 right-6 bg-yellow-500 text-white px-5 py-3 rounded-full shadow-lg hover:bg-yellow-600 transition-all flex items-center gap-2 font-semibold"
        >
          🛒 View Cart ({cart.length})
        </button>
      )}
    </div>
  );
}
