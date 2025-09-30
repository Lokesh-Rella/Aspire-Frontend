import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const nav = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <nav className="w-full bg-blue-500 dark:bg-gray-800 text-white px-6 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="text-2xl font-bold cursor-pointer" onClick={() => nav("/")}>
          Logo
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="hover:text-gray-200">Home</Link>
          <Link to="/colleges" className="hover:text-gray-200">Colleges</Link>
          <Link to="/reviews" className="hover:text-gray-200">Reviews</Link>
          <Link to="/favorites" className="hover:text-gray-200">Favorites</Link>
          <button className="hover:text-gray-200">Logout</button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col mt-2 space-y-2 bg-blue-500 dark:bg-gray-800 p-4 rounded-lg">
          <Link to="/" className="hover:text-gray-200" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/colleges" className="hover:text-gray-200" onClick={() => setMenuOpen(false)}>Colleges</Link>
          <Link to="/reviews" className="hover:text-gray-200" onClick={() => setMenuOpen(false)}>Reviews</Link>
          <Link to="/favorites" className="hover:text-gray-200" onClick={() => setMenuOpen(false)}>Favorites</Link>
          <button className="hover:text-gray-200" onClick={() => setMenuOpen(false)}>Logout</button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="mt-2 p-1 rounded hover:bg-blue-600 dark:hover:bg-gray-700"
          >
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
