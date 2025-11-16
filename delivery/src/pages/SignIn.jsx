import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_ENDPOINTS } from '../config/api';

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(API_ENDPOINTS.LOGIN, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.msg || 'Login failed');

      // Preserve locally updated profile fields (phone, vehicleNo, restaurantName)
      // so they remain after logging in again, even if the backend user object
      // does not yet store these values.
      let previousUser = null;
      try {
        previousUser = JSON.parse(localStorage.getItem('user') || 'null');
      } catch {
        previousUser = null;
      }

      const mergedUser = {
        ...(data.user || {}),
        phone: previousUser?.phone || data.user?.phone,
        vehicleNo: previousUser?.vehicleNo || data.user?.vehicleNo,
        restaurantName: previousUser?.restaurantName || data.user?.restaurantName,
      };

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(mergedUser));
      navigate('/');
    } catch (err) {
      if (err.message === 'Failed to fetch' || err.name === 'TypeError') {
        setError('Cannot connect to server. Please make sure the backend is running on http://localhost:7000');
      } else {
        setError(err.message || 'Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-primary-50 p-4 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Hero */}
          <div className="hidden lg:flex flex-col items-center text-center animate-slide-up">
            <div className="w-80 h-80 bg-gradient-to-br from-primary-400/30 to-primary-600/30 rounded-full flex items-center justify-center text-9xl mb-8 shadow-xl-soft backdrop-blur-sm">
              🛵
            </div>
            <h3 className='text-4xl font-bold mb-4 text-gray-800'>Ready to deliver smiles?</h3>
            <p className='text-xl text-gray-600'>Log in to start your journey! ✨</p>
          </div>

          {/* Sign In Card */}
          <div className="card shadow-xl-soft animate-fade-in max-w-md mx-auto w-full"> 
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h2>
              <p className="text-gray-600">Sign in to your account</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="email">
                  Email Address
                </label>
                <input 
                  className="input" 
                  id="email" 
                  type="email" 
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="password">
                  Password
                </label>
                <input 
                  className="input" 
                  id="password" 
                  type="password" 
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  required
                />
              </div>
              
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}
              
              <button
                className="btn btn-primary w-full py-3 text-base"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
              
              <p className="text-center text-sm text-gray-600">
                Don't have an account?{' '}
                <Link to="/signup" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline transition-colors">
                  Create Account
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;