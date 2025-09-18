"use client";

import React from "react";

const About = () => {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
        About Us
      </h1>
      <p className="text-lg text-gray-600 text-center max-w-3xl">
        Welcome to <span className="font-semibold">CarShowroom</span>!  
        We are passionate about delivering the best in luxury, sports, and
        electric vehicles.  
        Our goal is to make your car-buying journey simple, exciting, and
        memorable.  
        Whether you’re looking for speed, comfort, or innovation — we have the
        perfect car waiting for you.
      </p>
    </main>
  );
};

export default About;
