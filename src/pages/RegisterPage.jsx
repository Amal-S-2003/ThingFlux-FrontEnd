import React from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Lock } from "lucide-react";
import { Link } from "react-router-dom";

function RegisterPage() {
  return (
    <section
      className="text-center md:h-[calc(100vh-74px)]  py-10  bg-green-50  flex flex-col justify-center"
      style={{
        backgroundImage: "url('./bg2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto px-6">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center md:text-left"
        >
          <img
            src="./register.jpg"
            alt="Register Illustration"
            className="w-full max-w-md mx-auto mb-8 rounded-xl shadow-xl"
          />
          <h2 className="text-3xl font-bold mb-4 text-green-800 text-center">
            Create Your Account
          </h2>
          <p className="text-md md:mb-8 mb-0 text-gray-700 text-center">
            Join ThingFlux and start renting or listing items easily.
          </p>
        </motion.div>

        {/* Right Side (Form) */}
        <motion.form
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 max-w-lg w-full backdrop-blur-md bg-white/50 border border-white/40 p-8 rounded-2xl shadow-2xl space-y-3 text-left"
        >
          {/* Input Field Template */}
          {[
            {
              label: "Name",
              icon: <User size={18} />,
              type: "text",
              placeholder: "Enter your name",
            },
            {
              label: "Email",
              icon: <Mail size={18} />,
              type: "email",
              placeholder: "Enter your email",
            },
            {
              label: "Phone",
              icon: <Phone size={18} />,
              type: "tel",
              placeholder: "Enter your phone number",
            },
            {
              label: "Password",
              icon: <Lock size={18} />,
              type: "password",
              placeholder: "Enter your password",
            },
          ].map((field, idx) => (
            <div key={idx}>
              <label className="text-gray-700 font-medium mb-1 flex items-center gap-2">
                {field.icon} {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                className="w-full px-4 py-2 bg-green-50 rounded-md border-b-2 border-transparent  focus:border-green-500 focus:outline-none  outline-1 transition-all duration-300 ease-in outline-green-300"
              />
            </div>
          ))}

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition shadow-md"
          >
            Register
          </motion.button>

          {/* Redirect to Login */}
          <p className="text-center text-gray-600 mt-2">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-green-700 font-medium hover:underline"
            >
              Login
            </Link>
          </p>
        </motion.form>
      </div>
    </section>
  );
}

export default RegisterPage;
