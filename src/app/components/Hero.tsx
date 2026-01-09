import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { ArrowRight, Users, Leaf, Ban } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-lime-50 via-white to-yellow-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10">
            <div className="inline-block px-4 py-2 bg-lime-100 text-lime-700 rounded-full">
              🌱 100% Organic & Natural
            </div>
            <h1 className="text-gray-900 text-3xl sm:text-4xl md:text-5xl leading-tight font-semibold">
              Nourishing Your Little One with Pure, Healthy Goodness
            </h1>
            <p className="text-gray-600 max-w-lg text-sm sm:text-base">
              Give your baby the best start in life with our carefully crafted, 
              organic baby food made from fresh, wholesome ingredients.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                Start Shopping
                <ArrowRight className="ml-2 size-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-purple-400 text-purple-700 hover:bg-purple-50">
                Learn More
              </Button>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 pt-4">
              <div className="flex items-center gap-2">
                <Users className="size-5 text-lime-600" aria-hidden="true" />
                <div className="text-gray-900">Trusted by Local Families</div>
              </div>
              <div className="hidden sm:block h-12 w-px bg-gray-300" />
              <div className="flex items-center gap-2">
                <Leaf className="size-5 text-lime-600" aria-hidden="true" />
                <div className="text-gray-900">Batch-Made Fresh</div>
              </div>
              <div className="hidden sm:block h-12 w-px bg-gray-300" />
              <div className="flex items-center gap-2">
                <Ban className="size-5 text-lime-600" aria-hidden="true" />
                <div className="text-gray-900">Zero Preservatives</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-200 via-purple-200 to-yellow-200 rounded-full blur-3xl opacity-30 animate-pulse" />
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