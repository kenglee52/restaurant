import React from 'react';

const About = () => {
  return (
    <div className="bg-gradient-to-t from-amber-900 via-amber-950 to-black min-h-screen text-white flex flex-col items-center justify-center px-6 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">About Our Restaurant</h1>
      <p className="max-w-2xl text-center text-lg md:text-xl mb-8 leading-relaxed">
        Welcome to <span className="text-yellow-400 font-semibold">Delicious Bites</span>, 
        where every meal is crafted with passion and fresh ingredients.  
        Our mission is to bring authentic flavors, cozy atmosphere, and unforgettable 
        dining experiences to all our guests.
      </p>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl w-full">
        <div className="bg-gray-900 rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">
          <h2 className="text-2xl font-semibold text-yellow-400 mb-3">Our Story</h2>
          <p className="text-gray-300">
            Started as a small family restaurant, we have grown into a place where people 
            gather to enjoy food and create memories together.
          </p>
        </div>
        <div className="bg-gray-900 rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">
          <h2 className="text-2xl font-semibold text-yellow-400 mb-3">Our Food</h2>
          <p className="text-gray-300">
            From local favorites to international dishes, our menu is carefully prepared 
            with fresh, locally-sourced ingredients every day.
          </p>
        </div>
        <div className="bg-gray-900 rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">
          <h2 className="text-2xl font-semibold text-yellow-400 mb-3">Our Values</h2>
          <p className="text-gray-300">
            We believe in hospitality, quality, and community. Every dish served reflects 
            our dedication to excellence and customer happiness.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
