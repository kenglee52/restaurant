import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-black min-h-screen text-white flex flex-col justify-between">
      {/* Main content */}
      <div className="flex flex-col items-center px-6 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">Contact Us</h1>
        <p className="text-gray-300 text-center max-w-xl mb-12">
          Have questions or want to make a reservation? We’d love to hear from you. 
          Reach out through the form below or connect with us directly!
        </p>

        <div className="grid md:grid-cols-2 gap-10 w-full max-w-6xl">
          {/* Contact Info */}
          <div className="space-y-6 bg-gray-900 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold text-yellow-400 mb-4">Get in Touch</h2>
            <div className="flex items-center space-x-3">
              <Phone className="text-yellow-400" />
              <p className="text-gray-300">+856 20 1234 5678</p>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="text-yellow-400" />
              <p className="text-gray-300">info@deliciousbites.com</p>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="text-yellow-400" />
              <p className="text-gray-300">123 Main Street, Vientiane, Laos</p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="bg-gray-900 rounded-2xl shadow-lg p-8 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Your email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea 
                rows="4" 
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Your message"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 py-6 mt-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6">
          <p className="text-gray-400 text-sm">© 2025 Delicious Bites. All Rights Reserved.</p>
          <div className="flex space-x-5 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-yellow-400"><Facebook size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-yellow-400"><Instagram size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-yellow-400"><Twitter size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
