import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react"; // optional icon for dropdown

function Navbar() {
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "City", path: "/City" },
    { name: "Property", path: "/Property" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-2xl font-bold text-blue-600">Logo</div>

          {/* Navigation Items */}
          <div className="flex space-x-6 items-center relative">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  location.pathname === item.path
                    ? "text-white bg-blue-600"
                    : "text-gray-700 hover:text-white hover:bg-blue-500"
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Dropdown for Admin */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="px-4 py-2 text-sm font-medium rounded-md text-gray-700 hover:text-white hover:bg-blue-500 flex items-center gap-1"
              >
                Admin <ChevronDown size={16} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg">
                  <Link
                    to="/CityAdmin"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-100"
                  >
                    City Admin
                  </Link>
                  <Link
                    to="/PropertyAdmin"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-100"
                  >
                    Property Admin
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
