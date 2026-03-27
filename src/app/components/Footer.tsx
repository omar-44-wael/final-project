import { Link } from 'react-router';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-[#262626] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="text-2xl font-bold mb-4">
              <span className="text-white">Tee</span>
              <span className="text-[#10b981]">Craft</span>
            </div>
            <p className="text-gray-400 text-sm">
              Premium custom t-shirts for the modern generation. Express yourself.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-400 hover:text-[#10b981] text-sm transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/custom-builder" className="text-gray-400 hover:text-[#10b981] text-sm transition-colors">
                  Custom Builder
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-[#10b981] text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-[#10b981] text-sm transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Shipping Info</li>
              <li className="text-gray-400 text-sm">Returns</li>
              <li className="text-gray-400 text-sm">Size Guide</li>
              <li className="text-gray-400 text-sm">FAQ</li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#10b981] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#10b981] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#10b981] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#10b981] transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              Subscribe to our newsletter for exclusive deals
            </p>
            <div className="mt-2 flex">
              <input
                type="email"
                placeholder="Email"
                className="bg-[#1a1a1a] text-white px-4 py-2 rounded-l-lg text-sm flex-1 outline-none border border-[#262626] focus:border-[#10b981]"
              />
              <button className="bg-[#10b981] text-black px-4 py-2 rounded-r-lg font-semibold text-sm hover:bg-[#0d9668] transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#262626] mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 TeeCraft. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
