

// import React from "react";
// import { Link, useLocation } from "react-router-dom";
// import { Home, Utensils, User, ShoppingCart, LogOut } from "lucide-react";
// import chefLogo from "../assets/chef-logo.jpg"; // ✅ Import the logo

// const Navbar = () => {
//   const location = useLocation();

//   return (
//     <header className="w-full bg-white shadow-md py-4 px-8 flex justify-between items-center sticky top-0 z-50">
//       {/* Logo Section */}
//       <div className="flex items-center gap-2">
//         {/* ✅ Chef Logo Image */}
//         <img
//           src={chefLogo}
//           alt="Chef Logo"
//           className="w-10 h-10 object-contain rounded-full border border-yellow-400"
//         />
//         <h1 className="text-2xl font-bold text-yellow-600 flex items-center">
//           Craverr<span className="text-gray-800 ml-1"></span>
//         </h1>
//       </div>

//       {/* Navigation Links */}
//       <nav className="flex items-center gap-6 text-gray-700 font-medium">
//         <Link
//           to="/"
//           className={`flex items-center gap-1 hover:text-yellow-600 transition ${
//             location.pathname === "/" ? "text-yellow-600 font-semibold" : ""
//           }`}
//         >
//           <Home size={18} /> Home
//         </Link>

//         <Link
//           to="/menu"
//           className={`flex items-center gap-1 hover:text-yellow-600 transition ${
//             location.pathname === "/menu" ? "text-yellow-600 font-semibold" : ""
//           }`}
//         >
//           <Utensils size={18} /> Menu
//         </Link>

//         <Link
//           to="/profile"
//           className={`flex items-center gap-1 hover:text-yellow-600 transition ${
//             location.pathname === "/profile" ? "text-yellow-600 font-semibold" : ""
//           }`}
//         >
//           <User size={18} /> Profile
//         </Link>

//         <Link
//           to="/cart"
//           className={`flex items-center gap-1 hover:text-yellow-600 transition ${
//             location.pathname === "/cart" ? "text-yellow-600 font-semibold" : ""
//           }`}
//         >
//           <ShoppingCart size={18} /> Cart
//         </Link>

//         <Link
//           to="/orders"
//           className={`flex items-center gap-1 hover:text-yellow-600 transition ${
//             location.pathname === "/orders" ? "text-yellow-600 font-semibold" : ""
//           }`}
//         >
//           <ShoppingCart size={18} /> Orders
//         </Link>

//         <Link
//           to="/logout"
//           className="flex items-center gap-1 text-red-500 hover:text-red-600 transition"
//         >
//           <LogOut size={18} /> Logout
//         </Link>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, Utensils, User, ShoppingCart, LogOut } from "lucide-react";
import chefLogo from "../../assets/chef-logo.jpg"; // ✅ Import the logo

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Cart state
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart") || "[]");
    } catch {
      return [];
    }
  });

  // Update localStorage when cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Total quantity
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="w-full bg-white shadow-md py-4 px-8 flex justify-between items-center sticky top-0 z-50">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <img
          src={chefLogo}
          alt="Chef Logo"
          className="w-10 h-10 object-contain rounded-full border border-yellow-400"
        />
        <h1 className="text-2xl font-bold text-yellow-600 flex items-center">
          YumYard<span className="text-gray-800 ml-1"></span>
        </h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex items-center gap-6 text-gray-700 font-medium">
        <Link
          to="/customer-home"
          className={`flex items-center gap-1 hover:text-yellow-600 transition ${
            location.pathname === "/customer-home" ? "text-yellow-600 font-semibold" : ""
          }`}
        >
          <Home size={18} /> Home
        </Link>

        <Link
          to="/customer-menu"
          className={`flex items-center gap-1 hover:text-yellow-600 transition ${
            location.pathname === "/customer-menu" ? "text-yellow-600 font-semibold" : ""
          }`}
        >
          <Utensils size={18} /> Menu
        </Link>

        <Link
          to="/customer-profile"
          className={`flex items-center gap-1 hover:text-yellow-600 transition ${
            location.pathname === "/customer-profile" ? "text-yellow-600 font-semibold" : ""
          }`}
        >
          <User size={18} /> Profile
        </Link>

        {/* Cart with dynamic count */}
        <button
          onClick={() => navigate("/customer-cart")}
          className={`relative flex items-center gap-1 hover:text-yellow-600 transition ${
            location.pathname === "/customer-cart" ? "text-yellow-600 font-semibold" : ""
          }`}
        >
          <ShoppingCart size={18} /> Cart
          {totalQty > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {totalQty}
            </span>
          )}
        </button>

        <Link
          to="/customer-orders"
          className={`flex items-center gap-1 hover:text-yellow-600 transition ${
            location.pathname === "/customer-orders" ? "text-yellow-600 font-semibold" : ""
          }`}
        >
          <ShoppingCart size={18} /> Orders
        </Link>

        <Link
          to="/customer-login"
          className="flex items-center gap-1 text-red-500 hover:text-red-600 transition"
        >
          <LogOut size={18} /> Logout
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;

