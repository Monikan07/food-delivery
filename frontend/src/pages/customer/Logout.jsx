import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    try {
      // Preserve non-auth data if needed; for now clear only session-like keys
      localStorage.removeItem("cart");
      // Optionally clear profile to simulate real logout; comment out if not desired
      // localStorage.removeItem("profile");
    } catch {}

    const t = setTimeout(() => navigate("/"), 800);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-yellow-50 to-white">
      <div className="bg-white/90 backdrop-blur p-8 rounded-2xl shadow-lg text-center border border-yellow-100">
        <div className="w-10 h-10 mx-auto mb-4 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-700 font-medium">Logging you out…</p>
      </div>
    </div>
  );
}
