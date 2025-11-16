import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import home from "../../assets/home.png";
import { authAPI } from "../../services/api";
import { useToast } from "../../components/common/ToastProvider.jsx";

const CustomerSignup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("form"); // "form" | "otp"
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      await authAPI.signupWithOtp(name, email, password);
      showToast("OTP has been sent to your email. Please enter it to verify.", "info");
      setStep("otp");
    } catch (err) {
      console.error("Signup with OTP failed", err);
      setError(err.message || "Failed to sign up. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");

    if (!otp) {
      setError("Please enter the OTP sent to your email.");
      return;
    }

    try {
      setLoading(true);
      await authAPI.verifyOtp(email, otp);
      // Persist basic customer info for later use (welcome/profile/checkout)
      try {
        // Save customer identity
        localStorage.setItem(
          'customerUser',
          JSON.stringify({ name, email })
        );
        // Initialize profile with name and email if not already set
        const existingProfile = JSON.parse(localStorage.getItem('profile') || 'null');
        if (!existingProfile) {
          localStorage.setItem(
            'profile',
            JSON.stringify({ name, email, phone: '', address: '' })
          );
        }
      } catch {}

      showToast("Email verified successfully. You can now sign in.", "success");
      navigate("/customer-login");
    } catch (err) {
      console.error("OTP verification failed", err);
      setError(err.message || "Failed to verify OTP. Please try again.");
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
              Join <span className="italic text-gray-900">YamYard</span>
            </h2>
            <img
              src={home}
              alt="Food Illustration"
              className="mx-auto w-64 drop-shadow-2xl animate-bounce-slow"
            />
            <p className="mt-6 text-white/90 italic text-sm font-medium">
              "Sign up and start your cravings journey today!"
            </p>
          </div>

          {/* Decorative overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#fcbf0a]/80 to-transparent opacity-90"></div>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex items-center justify-center p-10 bg-white">
          <div className="w-full max-w-sm">
            <h3 className="text-3xl font-bold text-center text-[#fcbf0a] mb-8">
              {step === "form" ? "Create your account" : "Verify your email"}
            </h3>

            {error && (
              <p className="text-center text-red-600 mb-4 text-sm">{error}</p>
            )}

            {step === "form" ? (
              <form onSubmit={handleSignup} className="space-y-5">
                {/* Name Field */}
                <div>
                  <label className="block text-gray-700 font-semibold text-sm mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fcbf0a] focus:border-transparent transition"
                  />
                </div>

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

                {/* Phone Field */}
                <div>
                  <label className="block text-gray-700 font-semibold text-sm mb-1">
                    Phone Number (optional)
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="px-3 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#fcbf0a] focus:border-transparent text-sm"
                    >
                      <option value="+91">India (+91)</option>
                      <option value="+1">USA (+1)</option>
                    </select>
                    <input
                      type="tel"
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fcbf0a] focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-gray-700 font-semibold text-sm mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password"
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

                {/* Sign Up Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 mt-2 bg-[#fcbf0a] text-black font-semibold rounded-lg shadow-md hover:bg-[#ffd54f] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending OTP..." : "Sign Up"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div>
                  <label className="block text-gray-700 font-semibold text-sm mb-1">
                    Enter OTP sent to {email || "your email"}
                  </label>
                  <input
                    type="text"
                    placeholder="6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fcbf0a] focus:border-transparent transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 mt-2 bg-[#fcbf0a] text-black font-semibold rounded-lg shadow-md hover:bg-[#ffd54f] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>
              </form>
            )}

            {/* Sign In Redirect */}
            <p className="text-center text-gray-600 mt-6 text-sm">
              Already have an account?{" "}
              <Link
                to="/customer-login"
                className="text-[#fcbf0a] font-semibold hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerSignup;
