import React from "react";
import { useNavigate } from "react-router-dom";
import heroImg from "../../assets/foodplate.jpg";
import Navbar from "../../components/customer/Navbar.jsx";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full min-h-screen font-sans bg-[#FFFDF7] text-gray-900 overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section - new layout */}
      <section className="px-4 sm:px-6 md:px-10 lg:px-16 py-10 md:py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left column */}
          <div className="space-y-6">
            <p className="text-xs font-semibold tracking-[0.3em] text-yellow-500 uppercase">
              Welcome to YumYard
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight font-serif">
              Taste the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-500">
                Joy
              </span>{" "}
              of Every Bite.
            </h1>
            <p className="text-base md:text-lg text-gray-700 max-w-md leading-relaxed">
              Crafted with love, cooked to perfection  we deliver happiness straight to your
              doorstep. Fresh. Fast. Flawless.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => navigate("/customer-menu")}
                className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full text-sm md:text-base font-semibold shadow-md hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-transform duration-300"
              >
                Order Now 🍔
              </button>
              <button
                onClick={() => navigate("/customer-menu")}
                className="px-8 py-3 border-2 border-yellow-500 text-yellow-700 rounded-full text-sm md:text-base font-semibold bg-white/80 hover:bg-yellow-50 transition-colors duration-300 flex items-center gap-2"
              >
                <span>Explore Menu</span>
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Right column */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-yellow-200 via-yellow-300 to-orange-300 opacity-70 blur-xl" />
              <div className="relative bg-white rounded-3xl shadow-2xl p-4 md:p-6">
                <img
                  src={heroImg}
                  alt="Delicious food"
                  className="w-80 h-80 md:w-[420px] md:h-[420px] object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


