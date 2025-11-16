import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="w-screen h-screen bg-cover bg-center bg-no-repeat flex justify-end items-center px-10 lg:px-24 relative"
      style={{
        backgroundImage: `url("https://img.freepik.com/premium-photo/assorted-various-indian-food-dark-rustic-background-with-traditional-dishes_1235831-43068.jpg")`,
      }}
    >
  <div className="absolute inset-0 bg-red bg-opacity-40 pointer-events-none"></div>

  <div className="relative z-10 text-right text-white max-w-lg">
        <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
          Deliciousness <br /> Awaits <span className="text-yellow-400">😋</span>
        </h1>

        <p className="text-black-200 text-lg mt-4">Start Your Food Journey with Us!</p>

        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={() => navigate("/customer-login")}
            className="bg-yellow-400 text-red font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 hover:scale-105 transition"
          >
            👤 Customer Login
          </button>

          <button
            onClick={() => navigate("/signin")}
            className="border border-yellow-400 text-yellow-400 font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 hover:text-black hover:scale-105 transition"
          >
            🍽️ Restaurant Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
