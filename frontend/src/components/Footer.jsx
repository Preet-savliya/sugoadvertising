import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-xl font-bold">
                Sugo <span className="text-red-600">Advertising</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Your trusted partner in offline advertising and marketing solutions. Making your brand visible everywhere.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors" data-testid="facebook-link">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors" data-testid="twitter-link">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors" data-testid="instagram-link">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors" data-testid="linkedin-link">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-400 hover:text-red-600 transition-colors" data-testid="footer-link-home">Home</Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-red-600 transition-colors" data-testid="footer-link-services">Services</Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-gray-400 hover:text-red-600 transition-colors" data-testid="footer-link-portfolio">Portfolio</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-red-600 transition-colors" data-testid="footer-link-about">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-red-600 transition-colors" data-testid="footer-link-contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Hoardings & Billboards</li>
              <li>Auto Rickshaw Advertising</li>
              <li>Bus Branding</li>
              <li>LED Screen Advertising</li>
              <li>Newspaper Ads</li>
              <li>Shop Branding</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-red-600 mt-1 flex-shrink-0" />
                <span>123 Marketing Street, Business District, Mumbai, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="text-red-600 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="text-red-600 flex-shrink-0" />
                <span>info@sugoadvertising.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Sugo Advertising. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
