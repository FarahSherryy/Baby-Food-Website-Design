import { ShoppingCart, Menu } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { useCart } from '@/hooks/useCart';

export function Header() {
  const { getTotalItems } = useCart();
  const cartCount = getTotalItems();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ImageWithFallback src="/images/teenylogo.jpg" alt="Teeny logo" className="h-12 sm:h-14 md:h-16 w-auto" />
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#products" className="text-gray-700 hover:text-orange-600 transition-colors">Products</a>
          <a href="#about" className="text-gray-700 hover:text-orange-600 transition-colors">About</a>
          <a href="#benefits" className="text-gray-700 hover:text-orange-600 transition-colors">Benefits</a>
          <a href="#testimonials" className="text-gray-700 hover:text-orange-600 transition-colors">Testimonials</a>
        </nav>
        
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative"
            onClick={() => window.location.href = '/cart'}
          >
            <ShoppingCart className="size-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full size-5 flex items-center justify-center font-semibold">
                {cartCount}
              </span>
            )}
          </Button>
          <Button className="hidden md:inline-flex bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white">
            Shop Now
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="size-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}