import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Check } from 'lucide-react';
import { Button } from './ui/button';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from './ui/carousel';

const values = [
  'Ready in 1-2 mins',
  'Steamed and freeze-dried',
  'Only pure ingredients',
  'No preservatives or additives',
  'Free from salt, sugar and oil',
  'Authentic Lebanese Cuisine'
];

export function About() {
  const [api, setApi] = React.useState<CarouselApi | null>(null);

  React.useEffect(() => {
    if (!api) return;
    const id = setInterval(() => {
      api.scrollNext();
    }, 2500); // auto-advance every ~2.5s
    return () => clearInterval(id);
  }, [api]);

  const aboutImages = [
    '/images/aboutus1.jpg',
    '/images/aboutus2.jpg',
    '/images/aboutus3.jpg',
  ];

  return (
    <section id="about" className="py-16 md:py-24 overflow-hidden" style={{ background: 'linear-gradient(to bottom right, #f0fdf4, #f3f4f6, #fffbeb)' }}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 rounded-3xl overflow-hidden shadow-2xl">
            <Carousel opts={{ loop: true }} setApi={setApi}>
              <CarouselContent>
                {aboutImages.map((src, i) => (
                  <CarouselItem key={i}>
                    <ImageWithFallback
                      src={src}
                      alt={`About image ${i + 1}`}
                      className="w-full h-[500px] object-cover"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
          
          <div className="space-y-6 order-1 md:order-2">
            <div className="inline-block px-4 py-2 rounded-full" style={{ backgroundColor: '#fef3c7', color: '#92400e' }}>
              🥕 Our Story
            </div>
            
            <h2 className="text-gray-900" style={{ color: '#1a1a1a' }}>
              Nutritious Baby Food That Parents Can Trust
            </h2>
            
            <p style={{ color: '#595a5a' }}>
              Teeny was born from real-life parenting adventures and a lot of love.
              As food-scientist moms, we wanted baby meals that are delicious, nutritious, and totally fuss-free.
              We take real fruits, vegetables, and grains, gently freeze-dry them to keep all the goodness, 
              and turn them into pouches that little hands can enjoy. 
              Our mission? To make mealtime joyful, stress-free, and full of smiles, for both babies and parents.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-3">
              {values.map((value, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="p-1 rounded-full mt-0.5" style={{ backgroundColor: '#e0f7f4' }}>
                    <Check className="size-4" style={{ color: '#2d9687' }} />
                  </div>
                  <span style={{ color: '#1a1a1a' }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}