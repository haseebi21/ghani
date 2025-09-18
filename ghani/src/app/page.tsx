"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      {/* Heading Section */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
        Welcome to Elite Car Showroom 🚗
      </h1>
      <p className="text-lg text-gray-600 text-center mb-8 max-w-2xl">
        Explore our collection of luxury and sports cars. Find your dream ride
        with premium features, comfort, and performance.
      </p>

      {/* Cars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
        {/* Card 1 */}
        <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition">
          <img
            src="https://images.unsplash.com/photo-1549921296-3b4a4d19c8c6"
            alt="Luxury Car"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Mercedes Benz
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Experience unmatched luxury and comfort with advanced technology.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition">
          <img
            src="https://images.unsplash.com/photo-1619767886558-efdc4d6a35e5"
            alt="Sports Car"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-800">Lamborghini</h2>
            <p className="text-gray-600 text-sm mt-2">
              Bold design, extreme speed, and top-notch performance.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition">
          <img
            src="https://images.unsplash.com/photo-1592194996308-7b43878e84a6"
            alt="Electric Car"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-800">Tesla Model S</h2>
            <p className="text-gray-600 text-sm mt-2">
              The future of electric driving with power and efficiency.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
