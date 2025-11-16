import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../../services/api";
import home from "../../assets/home.png";
import { useToast } from "../common/ToastProvider.jsx";

const SignIn = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await authAPI.login(email, password);

      // Store token in localStorage
      localStorage.setItem("authToken", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      showToast("Login successful!", "success");
      onLogin();
      navigate("/owner");
    } catch (err) {
      setError(err.message || "Invalid credentials");
      showToast(err.message || "Invalid credentials", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 via-white to-yellow-100">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all duration-500 hover:scale-[1.01]">
        {/* Left Side */}
        <div className="md:w-1/2 bg-[#fcbf0a] relative flex flex-col items-center justify-center p-10 text-center text-gray-900">
          <div className="z-10">
            <h2 className="text-4xl font-extrabold text-white drop-shadow-lg mb-4">
              Restaurant <span className="italic text-gray-900">YumYard</span>
            </h2>
            <img
              src={home}
              alt="Food Illustration"
              className="mx-auto w-64 drop-shadow-2xl animate-bounce-slow"
            />
            <p className="mt-6 text-white/90 italic text-sm font-medium">
              "Manage your menu, orders, and reviews in one place."
            </p>
          </div>

          {/* Decorative overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#fcbf0a]/80 to-transparent opacity-90"></div>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex items-center justify-center p-10 bg-white">
          <div className="w-full max-w-sm">
            <h3 className="text-3xl font-bold text-center text-[#fcbf0a] mb-8">
              Owner Sign In
            </h3>

            {error && (
              <p className="text-center text-red-600 mb-4 text-sm">{error}</p>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-gray-700 font-semibold text-sm mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fcbf0a] focus:border-transparent transition"
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-gray-700 font-semibold text-sm mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fcbf0a] transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 mt-2 bg-[#fcbf0a] text-black font-semibold rounded-lg shadow-md hover:bg-[#ffd54f] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
