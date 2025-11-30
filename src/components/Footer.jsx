import React from 'react';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 border-t border-neutral-800 text-white pt-16 pb-8 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="text-4xl">🥗</div>
              <span className="text-2xl font-display font-bold">Nairobi Menu</span>
            </div>
            <p className="text-neutral-400 text-sm">
              Your personalized one-month meal plan featuring delicious Kenyan cuisine with balanced nutrition and locally available ingredients.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                <Instagram size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#hero" className="text-neutral-400 hover:text-white transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="text-neutral-400 hover:text-white transition-colors text-sm">
                  Meal Plan
                </a>
              </li>
              <li>
                <a href="#nutrition" className="text-neutral-400 hover:text-white transition-colors text-sm">
                  Nutrition Info
                </a>
              </li>
              <li>
                <a href="#shopping" className="text-neutral-400 hover:text-white transition-colors text-sm">
                  Shopping List
                </a>
              </li>
            </ul>
          </div>

          {/* Meal Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4">Meal Types</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-sm text-neutral-400">
                <span className="text-lg">🌅</span>
                <span>Breakfast</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-neutral-400">
                <span className="text-lg">☀️</span>
                <span>Lunch</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-neutral-400">
                <span className="text-lg">🌙</span>
                <span>Dinner</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-neutral-400">
                <span className="text-lg">🇰🇪</span>
                <span>Traditional Kenyan</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm text-neutral-400">
                <MapPin size={18} className="flex-shrink-0 mt-1 text-white" />
                <span>Nairobi, Kenya</span>
              </li>
              <li className="flex items-start space-x-3 text-sm text-neutral-400">
                <Mail size={18} className="flex-shrink-0 mt-1 text-white" />
                <a href="mailto:info@nairobimenu.com" className="hover:text-white transition-colors">
                  info@nairobimenu.com
                </a>
              </li>
              <li className="flex items-start space-x-3 text-sm text-neutral-400">
                <Phone size={18} className="flex-shrink-0 mt-1 text-white" />
                <a href="tel:+254700000000" className="hover:text-white transition-colors">
                  +254 700 000 000
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-neutral-400 text-center md:text-left">
              © {currentYear} Nairobi Menu. All rights reserved.
            </p>
            <p className="text-sm text-neutral-400 flex items-center space-x-1">
              <span>Made with</span>
              <Heart size={16} className="text-red-500 fill-current" />
              <span>in Nairobi</span>
            </p>
            <div className="flex space-x-4 text-sm">
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <span className="text-neutral-600">|</span>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-xs text-neutral-500">
            Consult with a healthcare professional or registered dietitian before starting any new diet plan. 
            Adjust portions based on your individual nutritional needs and activity level.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
