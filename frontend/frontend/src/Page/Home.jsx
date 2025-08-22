import React from "react";
import {
  MapPin,
  Home as HomeIcon,
  TrendingUp,
  Users,
  Phone,
  Mail,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 via-red-500 to-indigo-600">
      {/* Hero Section */}
      <section className="text-center py-24 px-6 bg-gradient-to-r from-indigo-500 to-orange-600 text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          “Where dreams take shape, and houses become homes.”
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Explore the best properties around you with trusted agents and verified
          listings.
        </p>
        <button
          onClick={() => navigate("/City")}
          className="px-6 py-3 bg-white text-orange-600 font-semibold rounded-full shadow hover:bg-gray-100 transition"
        >
          Get Started
        </button>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <HomeIcon className="text-blue-600" size={32} />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">10K+</h3>
            <p className="text-gray-600">Properties Listed</p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-green-600" size={32} />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">8K+</h3>
            <p className="text-gray-600">Happy Clients</p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="text-orange-600" size={32} />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">95%</h3>
            <p className="text-gray-600">Satisfaction Rate</p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="text-purple-600" size={32} />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">500+</h3>
            <p className="text-gray-600">Verified Agents</p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">About Us</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We are a trusted real estate platform helping people find their
              dream homes across major cities. With thousands of verified
              listings, experienced agents, and advanced property search tools,
              we make your home-buying journey smooth and hassle-free.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to connect buyers with the right properties and
              ensure transparency in every deal.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1570129477492-45c003edd2be"
            alt="About Us"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-red-500 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white text-gray-800 rounded-xl shadow-lg hover:shadow-xl transition">
              <Phone className="mx-auto text-blue-600 mb-4" size={32} />
              <h4 className="font-semibold">Phone</h4>
              <p className="text-gray-600 mt-2">+91 98765 43210</p>
            </div>
            <div className="p-6 bg-white text-gray-800 rounded-xl shadow-lg hover:shadow-xl transition">
              <Mail className="mx-auto text-blue-600 mb-4" size={32} />
              <h4 className="font-semibold">Email</h4>
              <p className="text-gray-600 mt-2">support@realestate.com</p>
            </div>
            <div className="p-6 bg-white text-gray-800 rounded-xl shadow-lg hover:shadow-xl transition">
              <MapPin className="mx-auto text-blue-600 mb-4" size={32} />
              <h4 className="font-semibold">Office</h4>
              <p className="text-gray-600 mt-2">123 Real Estate Street, Mumbai</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center">
        <p>
          &copy; {new Date().getFullYear()} Real Estate All rights reserved Ankush.
        </p>
      </footer>
    </div>
  );
}

export default HomePage;
