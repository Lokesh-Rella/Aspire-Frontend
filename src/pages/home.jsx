// src/pages/Home.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaStar, FaHeart } from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/colleges");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-indigo-100 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 md:p-16 max-w-xl text-center relative overflow-hidden">
        
        {/* Decorative symbols */}
        <div className="absolute top-0 left-0 text-blue-100 text-6xl rotate-12 opacity-20">★</div>
        <div className="absolute bottom-0 right-0 text-pink-100 text-6xl -rotate-12 opacity-20">✦</div>

        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 flex justify-center items-center gap-3">
          <FaSearch className="text-blue-500 animate-bounce" /> 
          Discover, Explore, and Save 
          <FaHeart className="text-red-400 animate-pulse" />
        </h1>

        <p className="text-gray-600 mb-10 text-lg">
          Compare <FaStar className="inline text-yellow-400" /> ratings, programs, and find the best fit for your future.
        </p>

        <button
          className="px-10 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-600 transform hover:scale-105 transition duration-300 flex items-center justify-center gap-2"
          onClick={handleGetStarted}
        >
          Get Started <FaStar />
        </button>
      </div>
    </div>
  );
};

export default Home;
