import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const catRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (catRef.current && !catRef.current.contains(event.target)) {
        setCatOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-white relative shadow-sm">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-green-600">
        ThingFlux
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex space-x-6">
        <Link
          to="/"
          className="px-3 py-2 rounded-md hover:bg-green-50 font-medium transition"
        >
          Home
        </Link>

        {/* Categories Dropdown */}
        <div className="relative" ref={catRef}>
          <button
            onClick={() => setCatOpen(!catOpen)}
            className="px-3 py-2 rounded-md hover:bg-green-50 font-medium transition"
          >
            Categories
          </button>
          {catOpen && (
            <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-xl p-3 flex flex-col gap-2 z-20">
              <Link
                to="/categories/electrical"
                className="p-2 hover:bg-gray-50 rounded-lg"
              >
                Electrical
              </Link>
              <Link
                to="/categories/cars"
                className="p-2 hover:bg-gray-50 rounded-lg"
              >
                Cars
              </Link>
              <Link
                to="/categories/dress"
                className="p-2 hover:bg-gray-50 rounded-lg"
              >
                Dress
              </Link>
              <Link
                to="/categories/others"
                className="p-2 hover:bg-gray-50 rounded-lg"
              >
                Others
              </Link>
            </div>
          )}
        </div>

        <Link
          to="/notifications"
          className="px-3 py-2 rounded-md hover:bg-green-50 font-medium transition"
        >
          Notifications
        </Link>

        <Link
          to="/contact"
          className="px-3 py-2 rounded-md hover:bg-green-50 font-medium transition"
        >
          Contact
        </Link>
      </nav>

      {/* Desktop Action Buttons */}
      <div className="hidden md:flex space-x-4">
        <Link
          to="/login"
          className="px-4 py-2 border rounded-full text-green-600 border-green-600 hover:bg-green-600 hover:text-white transition"
        >
          Login
        </Link>
        <Link
          to="/list-item"
          className="px-4 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
        >
          List Your Item
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 bg-white shadow-lg transform transition-transform duration-300 z-50 flex flex-col items-center p-8 space-y-6 md:hidden
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Close Button */}
        <button
          className="self-end mb-6 text-2xl"
          onClick={() => setMenuOpen(false)}
        >
          <FaTimes />
        </button>

        <Link
          to="/"
          className="text-lg font-medium hover:text-green-600"
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>

        {/* Mobile Categories */}
        <div className="w-full text-center relative z-50">
          <div
            onClick={() => setCatOpen(!catOpen)}
            className="text-lg font-medium hover:text-green-600 mb-2 cursor-pointer"
          >
            Categories
          </div>

          {catOpen && (
            <div className="flex flex-col space-y-2 bg-white rounded-lg shadow p-4">
              <Link
                to="/categories/electrical"
                className="py-2  hover:text-green-600"
                onClick={() => { setMenuOpen(false); setCatOpen(false); }}
              >
                Electrical
              </Link>
              <Link
                to="/categories/cars"
                className="py-2 hover:text-green-600"
                onClick={() => { setMenuOpen(false); setCatOpen(false); }}
              >
                Cars
              </Link>
              <Link
                to="/categories/dress"
                className="py-2 hover:text-green-600"
                onClick={() => { setMenuOpen(false); setCatOpen(false); }}
              >
                Dress
              </Link>
              <Link
                to="/categories/others"
                className="py-2 hover:text-green-600"
                onClick={() => { setMenuOpen(false); setCatOpen(false); }}
              >
                Others
              </Link>
            </div>
          )}
        </div>

        <Link
          to="/notifications"
          className="text-lg font-medium hover:text-green-600"
          onClick={() => setMenuOpen(false)}
        >
          Notifications
        </Link>

        <Link
          to="/contact"
          className="text-lg font-medium hover:text-green-600"
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </Link>

        <div className="flex flex-col w-full space-y-3 mt-6">
          <Link
            to="/login"
            className="px-4 py-2 border rounded-full text-green-600 border-green-600 hover:bg-green-600 hover:text-white transition text-center"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
          <Link
            to="/list-item"
            className="px-4 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition text-center"
            onClick={() => setMenuOpen(false)}
          >
            List Your Item
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
