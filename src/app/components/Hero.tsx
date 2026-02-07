import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { ArrowRight, Users, Leaf, Ban } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden" style={{ background: 'linear-gradient(to bottom right, #f0fdf4, #ffffff, #fffbeb)' }}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10">
            <div className="inline-block px-4 py-2 rounded-full" style={{ backgroundColor: '#e0f7f4', color: '#2d9687' }}>
              🌱 Nutritious instant meals
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl leading-tight font-semibold" style={{ color: '#1a1a1a' }}>
              Nourishing Your Little One, Made Simple
            </h1>
            <p className="max-w-lg text-sm sm:text-base" style={{ color: '#595a5a' }}>
              Teany turns real, fresh ingredients into tiny, tasty meals that
              help your little one grow happy and healthy.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#products">
                <Button size="lg" className="text-white" style={{ background: '#f49759' }}>
                  Start Shopping
                  <ArrowRight className="ml-2 size-5" />
                </Button>
              </a>
              <a href="#about">
                <Button size="lg" variant="outline" style={{ borderColor: '#2d9687', color: '#2d9687' }}>
                  Learn More
                </Button>
              </a>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 pt-4">
              <div className="flex items-center gap-2">
                <Users className="size-5" style={{ color: '#2d9687' }} aria-hidden="true" />
                <div style={{ color: '#1a1a1a' }}>Pioneering innovation in Lebanon</div>
              </div>
              <div className="hidden sm:block h-12 w-px" style={{ backgroundColor: '#e0e0e0' }} />
              <div className="flex items-center gap-2">
                <Leaf className="size-5" style={{ color: '#2d9687' }} aria-hidden="true" />
                <div style={{ color: '#1a1a1a' }}>Steamed and freeze-dried</div>
              </div>
              <div className="hidden sm:block h-12 w-px" style={{ backgroundColor: '#e0e0e0' }} />
              <div className="flex items-center gap-2">
                <Ban className="size-5" style={{ color: '#2d9687' }} aria-hidden="true" />
                <div style={{ color: '#1a1a1a' }}>Zero Preservatives, salt, sugar and oil</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 rounded-full blur-3xl opacity-30 animate-pulse" style={{ background: 'linear-gradient(to bottom right, #a7ddd4, #d4a5f7, #fef3c7)' }} />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="/images/fourproducts.jpg"
                alt="Teeny baby food products"
                className="w-full h-64 sm:h-80 md:h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}