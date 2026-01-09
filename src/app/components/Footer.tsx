import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ImageWithFallback src="/images/teenylogo.jpg" alt="Teeny logo" className="h-6 w-auto" />
              <span className="text-white">Teeny</span>
            </div>
            <p className="text-gray-400 mb-4">
              Nourishing babies with organic, healthy food made with love.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 transition-colors">
                <Facebook className="size-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 transition-colors">
                <Instagram className="size-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 transition-colors">
                <Twitter className="size-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 transition-colors">
                <Mail className="size-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">6+ Months</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">8+ Months</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">10+ Months</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Bundles</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Teeny. All rights reserved. Made with ❤️ for healthy babies.</p>
        </div>
      </div>
    </footer>
  );
}