import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation(); 
  const navigate = useNavigate();

  const navItems = [
    { name: 'Home', path: '/home' },
    { name: 'Profile', path: '/profile' },
    { name: 'Orders', path: '/orders' },
    { name: 'My Orders', path: '/myorders' },
  ];

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/signin');
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-primary-600 shadow-soft backdrop-blur-sm bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          <Link 
            to="/home" 
            className="flex items-center gap-2 text-xl font-bold text-white hover:text-primary-50 transition-colors duration-200"
          >
            <span className="text-3xl animate-pulse-slow">🛵</span>
            <span className="hidden sm:inline">Delivery</span>
          </Link>

          <div className="flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  location.pathname === item.path
                    ? 'bg-white/15 text-white shadow-medium'
                    : 'text-primary-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <button 
              onClick={logout} 
              className="px-4 py-2 rounded-lg text-sm font-semibold text-primary-100 hover:bg-white/10 hover:text-white transition-all duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;