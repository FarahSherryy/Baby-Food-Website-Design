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
        <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <ImageWithFallback src="/images/teeny logo.png" alt="Teeny logo" className="h-16 sm:h-20 md:h-24 w-auto" />
        </a>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#products" className="text-gray-700 hover:text-opacity-100 transition-colors" style={{ '--hover-color': '#f49759' } as React.CSSProperties & { '--hover-color': string }}>Products</a>
          <a href="#about" className="text-gray-700 transition-colors hover:text-orange-400" style={{ color: '#595a5a' }}>About</a>
          <a href="#benefits" className="text-gray-700 transition-colors hover:text-orange-400" style={{ color: '#595a5a' }}>Benefits</a>
          <a href="#testimonials" className="text-gray-700 transition-colors hover:text-orange-400" style={{ color: '#595a5a' }}>Testimonials</a>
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
          <a href="#products">
            <Button className="hidden md:inline-flex text-white" style={{ background: 'linear-gradient(to right, #f49759, #dc2626)' }}>
              Shop Now
            </Button>
          </a>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="size-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}