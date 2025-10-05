import React from 'react';

const Services = () => {
  return (
    <div className="bg-black min-h-screen text-white flex flex-col items-center px-6 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-10 text-center">Our Services</h1>
      <p className="text-gray-300 text-center max-w-3xl mb-12">
        At <span className="text-yellow-400 font-semibold">Delicious Bites</span>, we don’t just serve food – 
        we create experiences. Whether you want to enjoy a cozy dinner, 
        grab a quick takeaway, or host a special celebration, we’ve got you covered.
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full">
        {/* Dine-In */}
        <div className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition">
          <img 
            src="https://miro.medium.com/v2/resize:fit:1400/0*v2AAf_1_9w66xfYD" 
            alt="Dine In" 
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-yellow-400 mb-3">Dine-In</h2>
            <p className="text-gray-300 mb-3">
              Enjoy your meal in our cozy and welcoming restaurant. 
              Perfect for family dinners, romantic evenings, or casual hangouts.
            </p>
            <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
              <li>Cozy & family-friendly environment</li>
              <li>Wide variety of cuisines</li>
              <li>Attentive staff & excellent service</li>
            </ul>
          </div>
        </div>

        {/* Takeaway */}
        <div className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition">
          <img 
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092" 
            alt="Takeaway" 
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-yellow-400 mb-3">Takeaway</h2>
            <p className="text-gray-300 mb-3">
              Don’t have time to dine in? Order your favorite dishes and 
              enjoy them at home, at work, or on the go.
            </p>
            <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
              <li>Fast preparation time</li>
              <li>Eco-friendly packaging</li>
              <li>Easy online ordering</li>
            </ul>
          </div>
        </div>

        {/* Catering */}
        <div className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition">
          <img 
            src="https://foodroot.in/wp-content/uploads/2021/09/Wedding-Catering.jpg" 
            alt="Catering" 
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-yellow-400 mb-3">Catering</h2>
            <p className="text-gray-300 mb-3">
              From birthdays to weddings, we provide catering services that 
              bring the taste of <span className="text-yellow-400">Delicious Bites</span> 
              to your special occasions.
            </p>
            <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
              <li>Customizable menu options</li>
              <li>Professional event setup</li>
              <li>Serving staff available</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
