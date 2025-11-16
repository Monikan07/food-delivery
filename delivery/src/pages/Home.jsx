import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [locationQuery, setLocationQuery] = useState('');
  const navigate = useNavigate();
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Heading + Search */}
            <div className="text-white animate-slide-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-2 text-balance">
                Choose Your Location &
              </h1>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 text-balance">
                Start Delivery
              </h2>
              <p className="text-primary-100 text-lg mb-10 max-w-md">
                Fast, reliable food delivery at your doorstep. Order now and enjoy delicious meals!
              </p>
              <div className="mt-4 flex bg-white rounded-xl overflow-hidden shadow-xl w-full max-w-lg">
                <input
                  type="text"
                  placeholder="Search Location..."
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  className="flex-1 p-4 text-gray-800 focus:outline-none placeholder-gray-400"
                />
                <button
                  type="button"
                  onClick={() => {
                    const q = locationQuery.trim();
                    if (q) {
                      navigate(`/orders?q=${encodeURIComponent(q)}`);
                    } else {
                      navigate('/orders');
                    }
                  }}
                  className="px-6 py-4 bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
                >
                  Search
                </button>
              </div>
            </div>
            
            {/* Right: Rider Illustration */}
            <div className="hidden lg:flex items-center justify-center animate-fade-in">
              <div className="relative">
                <div className="w-80 h-80 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-8xl shadow-xl-soft">
                  🛵
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-80 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-full opacity-80 animate-pulse-slow"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-hover text-center bg-white rounded-2xl shadow-[0_0_30px_rgba(248,80,80,0.8)] border border-red-300 py-8 px-6">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Get your food delivered in minutes</p>
            </div>
            <div className="card-hover text-center bg-white rounded-2xl shadow-[0_0_30px_rgba(248,80,80,0.8)] border border-red-300 py-8 px-6">
              <div className="text-4xl mb-4">🍔</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Fresh Food</h3>
              <p className="text-gray-600">Quality ingredients, delicious meals</p>
            </div>
            <div className="card-hover text-center bg-white rounded-2xl shadow-[0_0_30px_rgba(248,80,80,0.8)] border border-red-300 py-8 px-6">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Easy Payment</h3>
              <p className="text-gray-600">Secure and convenient checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;