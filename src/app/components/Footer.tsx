import { Facebook, Instagram } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Footer() {
  return (
    <footer className="py-12" style={{ backgroundColor: '#1a1a1a', color: '#999' }}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ImageWithFallback src="/images/teeny logo.png" alt="Teeny logo" className="h-12 w-auto" />
              <span className="text-white">Teeny</span>
            </div>
            <h3 className="text-white font-semibold mb-3">About Us</h3>
            <p className="text-gray-400 text-sm mb-4">
              From food-scientist moms to parents who want only the best for their children — Teeny is here for you.
              Made with 100% natural ingredients and powered by gentle, advanced technology, our meals are designed to support your baby's growth while fitting seamlessly into your busy life. Crafted under strict GMP and GHP standards and guided by a strong commitment to sustainability, Teeny makes nourishing your baby simple, stress-free, and guilt-free.
              You're not alone — we're here to make every mealtime easier.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 transition-colors">
                <Facebook className="size-5" />
              </a>
              <a href="https://www.instagram.com/teenybyneat?igsh=aWs5bnFhaHhkbjJ5" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 transition-colors">
                <Instagram className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Shop</h3>
            <ul className="space-y-2 mb-8">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Bundles</a></li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8 border-t border-gray-800 pt-8">
          <div>
            <h3 className="text-white font-semibold mb-3">Our Story</h3>
            <p className="text-gray-400 text-sm">
              Tiny bites, big beginnings!
              Teeny was born from real-life parenting adventures and a lot of love. As food-scientist moms, we wanted baby meals that are delicious, nutritious, and totally fuss-free.
              We take real fruits, vegetables, and grains, gently freeze-dry them to keep all the goodness, and turn them into pouches that little hands can enjoy. Our mission? To make mealtime joyful, stress-free, and full of smiles, for both babies and parents.
              Because every tiny bite matters, and every parent deserves a little peace of mind.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Privacy Policy</h3>
            <p className="text-gray-400 text-sm mb-3">
              At Teeny, your privacy matters. We only collect the information you provide (like name, email, and order details) to process orders, respond to inquiries, and improve our services.
            </p>
            <p className="text-gray-400 text-sm mb-3">
              We never sell your data. Your information is stored securely, and you can access, update, or delete it anytime.
            </p>
            <p className="text-gray-400 text-sm">
              For questions, contact us at <a href="mailto:Info@teenylb.com" className="text-orange-400 hover:text-orange-300">Info@teenylb.com</a>
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-1 gap-8 mb-8 border-t border-gray-800 pt-8">
          <div>
            <h3 className="text-white font-semibold mb-3">Terms of Service</h3>
            <p className="text-gray-400 text-sm mb-3">
              By using Teeny's website and services, you agree to our terms. Orders are subject to availability and secure payment. Content is owned by Teeny and protected by copyright. We may update these terms occasionally.
            </p>
            <p className="text-gray-400 text-sm">
              Questions? Contact us at <a href="mailto:Info@teenylb.com" className="text-orange-400 hover:text-orange-300">Info@teenylb.com</a>
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Teeny. All rights reserved. Made with ❤️ for healthy babies.</p>
        </div>
      </div>
    </footer>
  );
}