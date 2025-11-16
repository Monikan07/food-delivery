import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import home from "../../assets/home.png";
import { useToast } from "../../components/common/ToastProvider.jsx";

const CustomerLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast("Please fill all fields", "warning");
      return;
    }

    try {
      const res = await fetch("http://localhost:7000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        const msg = err.msg || "Invalid credentials";
        showToast(msg, "error");
        return;
      }

      const data = await res.json(); // { token, user }

      // Persist authenticated user + token so other pages can use them
      try {
        localStorage.setItem("customerUser", JSON.stringify(data.user || { email }));
        if (data.token) {
          localStorage.setItem("customerToken", data.token);
        }
      } catch {}

      showToast(`Welcome, ${data.user?.name || data.user?.email || email}`, "success");
      navigate("/customer-home");
    } catch (err) {
      showToast("Unable to reach server. Please try again.", "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 via-white to-yellow-100">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all duration-500 hover:scale-[1.01]">
        
        {/* Left Side */}
        <div className="md:w-1/2 bg-[#fcbf0a] relative flex flex-col items-center justify-center p-10 text-center text-gray-900">
          <div className="z-10">
            <h2 className="text-4xl font-extrabold text-white drop-shadow-lg mb-4">
              Welcome to <span className="italic text-gray-900">YamYard</span>
            </h2>
            <img
              src={home}
              alt="Food Illustration"
              className="mx-auto w-64 drop-shadow-2xl animate-bounce-slow"
            />
            <p className="mt-6 text-white/90 italic text-sm font-medium">
              “Fuel your cravings with every bite 🍕”
            </p>
          </div>

          {/* Decorative overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#fcbf0a]/80 to-transparent opacity-90"></div>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex items-center justify-center p-10 bg-white">
          <div className="w-full max-w-sm">
            <h3 className="text-3xl font-bold text-center text-[#fcbf0a] mb-8">
              Sign In to YamYard
            </h3>

            <form onSubmit={handleLogin} className="space-y-5">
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
                    {showPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.956 9.956 0 012.223-3.33"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 3l18 18"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                className="w-full py-3 mt-2 bg-[#fcbf0a] text-black font-semibold rounded-lg shadow-md hover:bg-[#ffd54f] transition-all duration-300"
              >
                Sign In
              </button>
            </form>

            {/* Sign Up Redirect */}
            <p className="text-center text-gray-600 mt-6 text-sm">
              Don’t have an account?{" "}
              <Link
                to="/customer-signup"
                className="text-[#fcbf0a] font-semibold hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerLogin;
