import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Orders from './pages/Orders.jsx';
import MyOrders from './pages/MyOrders';
import Profile from './pages/Profile';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Layout from './components/Layout';

const App = () => {
  return (
    <Routes>
      {/* Auth pages outside the main layout */}
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      
      {/* Routes that use the shared Navbar and Layout */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} /> 
        <Route path="home" element={<Home />} />
        <Route path="orders" element={<Orders />} />
        <Route path="myorders" element={<MyOrders />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      
      <Route path="*" element={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
            <p className="text-xl text-gray-600 mb-8">Page Not Found</p>
            <a href="/" className="btn btn-primary">Go Home</a>
          </div>
        </div>
      } />
    </Routes>
  );
};

export default App;