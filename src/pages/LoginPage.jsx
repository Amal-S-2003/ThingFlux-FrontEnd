import React from "react";
import { motion } from "framer-motion";
import { Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <section
      className="text-center md:h-[calc(100vh-74px)] h-[calc(100vh-60px)] bg-green-50 flex flex-col justify-center"
      style={{
        backgroundImage: "url('./bg2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto px-6">
        {/* Left Side (Form) */}
        <motion.form
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 max-w-lg w-full backdrop-blur-md bg-white/50 border border-white/40 p-8 rounded-2xl shadow-2xl space-y-5 text-left"
        >
          {/* Email Field */}
          <div>
            <label className="text-gray-700 font-medium mb-1 flex items-center gap-2">
              <Mail size={18} /> Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 bg-green-50 rounded-md border-b-2 border-transparent focus:border-green-500 focus:outline-none outline-1 transition-all duration-300 ease-in outline-green-300"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="text-gray-700 font-medium mb-1 flex items-center gap-2">
              <Lock size={18} /> Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 bg-green-50 rounded-md border-b-2 border-transparent focus:border-green-500 focus:outline-none outline-1 transition-all duration-300 ease-in outline-green-300"
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition shadow-md"
          >
            Login
          </motion.button>

          {/* Redirect to Register */}
          <p className="text-center text-gray-600 mt-4">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-green-700 font-medium hover:underline"
            >
              Register
            </Link>
          </p>
        </motion.form>

        {/* Right Side (Image + Text) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center md:text-left"
        >
          <img
            src="./login.jpg"
            alt="Login Illustration"
            className="w-full max-w-md mx-auto mb-6 md:mb-8 rounded-xl shadow-xl"
          />
          <h2 className="text-2xl md:text-3xl font-bold mb-3 text-green-800 text-center">
            Welcome Back
          </h2>
          <p className="text-sm md:text-md text-gray-700 text-center">
            Log in to continue your journey with <b>ThingFlux</b>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default LoginPage;
