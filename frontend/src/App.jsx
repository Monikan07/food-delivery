import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import LandingPage from "./pages/Landingpage";
import OwnerHome from "./pages/owner/Home";
import OwnerMenu from "./pages/owner/Menu";
import OwnerOrders from "./pages/owner/Orders";
import OwnerUpdateFood from "./pages/owner/UpdateFood";
import OwnerNavbar from "./components/owner/Navbar";
import OwnerAddFood from "./pages/owner/AddFood";
import OwnerReviews from "./pages/owner/Reviews";
import OwnerDashboard from "./pages/owner/Dashboard";
import SignIn from "./components/owner/Signinpage";
import CustomerLogin from "./pages/customer/CustomerLogin";
import CustomerHome from "./pages/customer/Home";
import CustomerSignup from "./pages/customer/CustomerSignup";
import Cart from "./pages/customer/Cart";
import Order from "./pages/customer/Order";
import ProfilePage from "./pages/customer/ProfilePage";
import CustomerMenu from "./pages/customer/CustomerMenu";
import CustomerCheckout from "./pages/customer/CustomerCheckout";
import PaymentPage from "./pages/customer/PaymentPage";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check if user is authenticated on app load
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  // Protected Route Component
  const ProtectedRoute = ({ children }) => {
    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      );
    }
    return isAuthenticated ? children : <Navigate to="/signin" replace />;
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        {isAuthenticated && <OwnerNavbar onLogout={handleLogout} />}
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/customer-login" element={<CustomerLogin />} />
          <Route path="/customer-home" element={<CustomerHome />} />
          <Route path="/customer-signup" element={<CustomerSignup />} />
          <Route path="/customer-menu" element={<CustomerMenu />} />
          <Route path="/customer-cart" element={<Cart />} />
          <Route path="/customer-checkout" element={<CustomerCheckout />} />
          <Route path="/customer-payment" element={<PaymentPage />} />
          <Route path="/customer-orders" element={<Order />} />
          <Route path="/customer-profile" element={<ProfilePage />} />

          {/* Owner/admin auth route */}
          <Route
            path="/signin"
            element={
              isAuthenticated ? (
                <Navigate to="/owner" replace />
              ) : (
                <SignIn onLogin={handleLogin} />
              )
            }
          />

          {/* Protected owner routes */}
          <Route
            path="/owner"
            element={
              <ProtectedRoute>
                <OwnerHome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/dashboard"
            element={
              <ProtectedRoute>
                <OwnerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/menu"
            element={
              <ProtectedRoute>
                <OwnerMenu />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/add-food"
            element={
              <ProtectedRoute>
                <OwnerAddFood />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/update-food/:id"
            element={
              <ProtectedRoute>
                <OwnerUpdateFood />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/orders"
            element={
              <ProtectedRoute>
                <OwnerOrders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/reviews"
            element={
              <ProtectedRoute>
                <OwnerReviews />
              </ProtectedRoute>
            }
          />

          {/* Default route */}
          <Route
            path="*"
            element={
              <Navigate
                to={isAuthenticated ? "/owner" : "/"}
                replace
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

// function App() {
//   return (
    
//     <BrowserRouter>
//       <div className="min-h-screen bg-white">
//         <SignIn/>
//         <Navbar />
//         <Routes>
//           <Route path="/signin" element={<SignIn />} />
//           <Route path="/" element={<Home />} />
//           <Route path="/menu" element={<Menu />} />
//           <Route path="/add-food" element={<AddFood />} />
//           <Route path="/update-food/:id" element={<UpdateFood />} />
//           <Route path="/orders" element={<Orders />} />
//         </Routes>
//   </div>
//      </BrowserRouter>
    
//   );
// }

// export default App;
