import React from "react";
import {
  FaSearch,
  FaBox,
  FaCreditCard,
  FaTruck,
  FaStar,
  FaChartLine,
  FaBullhorn,
  FaHandshake,
  FaLightbulb,
} from "react-icons/fa";

import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <div className="font-sans text-gray-800">
        {/* Hero Section */}
        <section className="text-center py-20 bg-green-100 px-4 sm:px-6 lg:px-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Rent Anything. Anytime. Anywhere.
          </h2>
          <p className="text-lg mb-6">
            From cameras to furniture, ThingFlux makes renting simple,
            affordable, and reliable.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center max-w-xl mx-auto bg-white p-2 rounded-full shadow-md">
            <input
              type="text"
              placeholder="What do you want to rent?"
              className="flex-1 px-4 py-2 rounded-l-full focus:outline-none mb-2 sm:mb-0"
            />
            <button className="bg-green-600 text-white px-6 py-2 rounded-full flex items-center justify-center sm:ml-2">
              <FaSearch className="mr-2" />
              Search
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20 bg-gradient-to-r from-gray-50 to-white">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
                About <span className="text-green-600">ThingFlux</span>
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                ThingFlux is a smart rental marketplace that connects people who
                want to rent with those who own. Whether it’s tools,
                electronics, vehicles, or everyday essentials — we make renting
                simple, affordable, and secure. Our platform empowers
                communities to share resources while saving money and reducing
                waste.
              </p>

              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Why <span className="text-green-600">Choose Us?</span>
              </h3>
              <ul className="space-y-4 text-gray-600">
                <li>✔ Fast and seamless booking with just a few clicks.</li>
                <li>✔ Verified users, secure payments, and trusted reviews.</li>
                <li>
                  ✔ Flexible delivery & pickup options to fit your lifestyle.
                </li>
                <li>✔ Dedicated 24/7 customer support for smooth rentals.</li>
              </ul>
            </div>

            {/* Right Content */}
            <div className="bg-gray-900 text-white rounded-2xl shadow-lg p-8 grid grid-cols-2 gap-6">
              <div className="border-b border-r border-gray-700 p-6 flex flex-col items-center">
                <FaChartLine className="text-green-500 text-3xl mb-3" />
                <h4 className="font-semibold text-lg mb-2">Smart Rentals</h4>
                <p className="text-sm text-gray-300">
                  Rent anything, anytime — from tools to tech — with our
                  easy-to-use platform.
                </p>
              </div>

              <div className="border-b border-gray-700 p-6 flex flex-col items-center">
                <FaBullhorn className="text-green-500 text-3xl mb-3" />
                <h4 className="font-semibold text-lg mb-2">Secure Payments</h4>
                <p className="text-sm text-gray-300">
                  Safe transactions with multiple payment options and deposit
                  security.
                </p>
              </div>

              <div className="border-r border-gray-700 p-6 flex flex-col items-center">
                <FaHandshake className="text-green-500 text-3xl mb-3" />
                <h4 className="font-semibold text-lg mb-2">
                  Trusted Community
                </h4>
                <p className="text-sm text-gray-300">
                  Verified renters & owners, reviews, and ratings ensure
                  confidence in every deal.
                </p>
              </div>

              <div className="p-6 flex flex-col items-center">
                <FaLightbulb className="text-green-500 text-3xl mb-3" />
                <h4 className="font-semibold text-lg mb-2">Sustainable Choice</h4>
                <p className="text-sm text-gray-300">
                  Reduce waste by sharing resources and making eco-friendly
                  rental choices.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how" className="py-20 px-4 sm:px-6 lg:px-20 bg-gray-50">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-800">
              How It <span className="text-green-600">Works</span>
            </h3>
            <p className="text-gray-600 mt-2">
              Simple steps to rent with ThingFlux
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center space-y-12 md:space-y-0 md:space-x-4">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center md:w-1/4 px-4">
              <div className="bg-black text-white w-16 h-16 flex items-center justify-center rounded-full text-xl font-bold shadow-lg mb-4">
                01
              </div>
              <FaBox className="text-green-600 text-3xl mb-3" />
              <h4 className="font-semibold text-lg mb-2">Browse Items</h4>
              <p className="text-gray-600 text-sm">Search from a variety of categories</p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center md:w-1/4 px-4">
              <div className="bg-black text-white w-16 h-16 flex items-center justify-center rounded-full text-xl font-bold shadow-lg mb-4">
                02
              </div>
              <FaCreditCard className="text-green-600 text-3xl mb-3" />
              <h4 className="font-semibold text-lg mb-2">Book & Pay</h4>
              <p className="text-gray-600 text-sm">Select dates, pay rental + deposit</p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center md:w-1/4 px-4">
              <div className="bg-black text-white w-16 h-16 flex items-center justify-center rounded-full text-xl font-bold shadow-lg mb-4">
                03
              </div>
              <FaTruck className="text-green-600 text-3xl mb-3" />
              <h4 className="font-semibold text-lg mb-2">Get It Delivered</h4>
              <p className="text-gray-600 text-sm">Pickup or doorstep delivery</p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center text-center md:w-1/4 px-4">
              <div className="bg-black text-white w-16 h-16 flex items-center justify-center rounded-full text-xl font-bold shadow-lg mb-4">
                04
              </div>
              <FaStar className="text-green-600 text-3xl mb-3" />
              <h4 className="font-semibold text-lg mb-2">Return & Review</h4>
              <p className="text-gray-600 text-sm">Hassle-free returns + reviews</p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="py-16 px-4 sm:px-6 lg:px-20 bg-gray-50">
          <h3 className="text-3xl font-bold mb-12 text-center">Popular Categories</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <div
              className="relative col-span-2 row-span-2 h-80 md:h-auto rounded-lg overflow-hidden group"
              style={{
                backgroundImage: "url('/c1.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-4 left-4 bg-white bg-opacity-80 px-3 py-1 rounded text-sm font-bold">
                FURNITURE
              </div>
            </div>

            <div
              className="relative h-40 rounded-lg overflow-hidden group"
              style={{
                backgroundImage: "url('/shoes.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-2 left-2 bg-white bg-opacity-80 px-2 py-1 rounded text-xs font-bold">
                SHOES
              </div>
            </div>

            <div
              className="relative h-40 rounded-lg overflow-hidden group"
              style={{
                backgroundImage: "url('/c3.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-2 left-2 bg-white bg-opacity-80 px-2 py-1 rounded text-xs font-bold">
                ACCESSORIES
              </div>
            </div>

            <div
              className="relative h-40 rounded-lg overflow-hidden group"
              style={{
                backgroundImage: "url('/gadgets.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-2 left-2 bg-white bg-opacity-80 px-2 py-1 rounded text-xs font-bold">
                GADGETS
              </div>
            </div>

            <div
              className="relative h-40 rounded-lg overflow-hidden group"
              style={{
                backgroundImage: "url('/c2.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-2 left-2 bg-white bg-opacity-80 px-2 py-1 rounded text-xs font-bold">
                TOYS
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 px-4 sm:px-6 lg:px-20 bg-gray-50">
          <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 text-center">
            What Our Users Say
          </h3>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <p className="text-gray-700 italic text-base sm:text-lg">
                “Rented a DSLR for my trip, smooth process & affordable!”
              </p>
              <span className="block mt-4 font-semibold text-gray-900 text-sm sm:text-base">
                - Alex M.
              </span>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <p className="text-gray-700 italic text-base sm:text-lg">
                “Earned extra income by renting my power tools. Highly recommend!”
              </p>
              <span className="block mt-4 font-semibold text-gray-900 text-sm sm:text-base">
                - Priya K.
              </span>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section
          className="py-20 bg-green-600 text-white text-center"
          style={{
            backgroundImage: "url('./bg1.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h3 className="text-3xl font-bold mb-4">Turn Your Things into Cash</h3>
          <p className="mb-6">Start renting with ThingFlux today!</p>
          <button className="px-6 py-3 bg-white text-green-800 uppercase font-semibold rounded-full hover:bg-gray-100 transition">
            List Your Item
          </button>
        </section>
      </div>
      <Footer />
    </>
  );
}
