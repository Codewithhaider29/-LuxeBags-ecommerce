import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, ShoppingBag } from "lucide-react";

const Footer = () => {
  const categories = [
    { id: 1, name: "Tote Bags", path: "/tote-bags" },
    { id: 2, name: "Shoulder Bags", path: "/shoulder-bags" },
    { id: 3, name: "Clutches", path: "/clutches" },
    { id: 4, name: "Backpacks", path: "/backpacks" },
  ];

  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center mb-4">
              <ShoppingBag className="h-6 w-6 text-red-600" />
              <span className="ml-2 text-xl font-serif">LuxeBags</span>
            </div>
            <p className="text-gray-400">Elevating your style with premium handbags.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition">
                  Home
                </Link>
              </li>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link to={category.path} className="text-gray-400 hover:text-white transition">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 bg-gray-800 text-white rounded-l focus:outline-none"
              />
              <button className="bg-red-600 hover:bg-red-700 px-4 rounded-r transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Terms and Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="text-center text-gray-400 space-y-4">
            <div className="flex justify-center space-x-4 text-sm">
              <a href="/terms-of-service" className="hover:text-white transition">Terms of Service</a>
              <span>•</span>
              <a href="/privacy-policy" className="hover:text-white transition">Privacy Policy</a>
              <span>•</span>
              <a href="/shipping-policy" className="hover:text-white transition">Shipping Policy</a>
              <span>•</span>
              <a href="/returns-exchanges" className="hover:text-white transition">Returns & Exchanges</a>
            </div>
            <p>&copy; 2024 LuxeBags. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
