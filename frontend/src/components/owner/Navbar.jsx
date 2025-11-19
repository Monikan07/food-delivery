import React from 'react';
import images from '../../assets/images.jpg';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = ({ onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    if (location.pathname.startsWith('/owner/update-food')) {
      return path === '/owner/menu';
    }
    return location.pathname === path;
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate('/signin');
  };

  return (
    <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 rounded-full flex items-center justify-center">
          <img src={images} alt="" />
        </div>
        <span className="text-3xl font-bold text-gray-800">YumYard</span>
      </div>

      <div className="flex items-center space-x-8">
        <Link 
          to="/owner" 
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
            isActive('/owner') 
              ? 'bg-yellow-400 text-gray-800' 
              : 'text-gray-700 hover:text-yellow-400'
          }`}
        >
          <span className="text-xl"></span>
          <span className="font-medium">Home</span>
        </Link>
        <Link 
          to="/owner/dashboard" 
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
            isActive('/owner/dashboard') 
              ? 'bg-yellow-400 text-gray-800' 
              : 'text-gray-700 hover:text-yellow-400'
          }`}
        >
          <span className="text-xl"></span>
          <span className="font-medium">Dashboard</span>
        </Link>
        {/* <Link 
          to="/profile" 
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
            isActive('/profile') 
              ? 'bg-yellow-400 text-gray-800' 
              : 'text-gray-700 hover:text-yellow-400'
          }`}
        >
          <span className="text-xl"></span>
          <span className="font-medium">Profile</span>
        </Link> */}
        <Link 
          to="/owner/menu" 
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
            isActive('/owner/menu') 
              ? 'bg-yellow-400 text-gray-800' 
              : 'text-gray-700 hover:text-yellow-400'
          }`}
        >
          <span className="text-xl"></span>
          <span className="font-medium">Your Menu</span>
        </Link>
        <Link 
          to="/owner/orders" 
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
            isActive('/owner/orders') 
              ? 'bg-yellow-400 text-gray-800' 
              : 'text-gray-700 hover:text-yellow-400'
          }`}
        >
          <span className="text-xl"></span>
          <span className="font-medium">Orders</span>
        </Link>
        <Link 
          to="/owner/reviews" 
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
            isActive('/owner/reviews') 
              ? 'bg-yellow-400 text-gray-800' 
              : 'text-gray-700 hover:text-yellow-400'
          }`}
        >
          <span className="text-xl"></span>
          <span className="font-medium">Reviews</span>
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-700 hover:text-red-500 transition"
        >
          <span className="text-xl"></span>
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
