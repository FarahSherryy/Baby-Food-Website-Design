import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Check } from 'lucide-react';
import { Button } from './ui/button';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from './ui/carousel';

const values = [
  'No artificial colors or flavors',
  'No preservatives or additives',
  'Non-GMO verified ingredients',
  'BPA-free packaging',
  'Certified organic produce',
  'Made fresh daily'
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
    <section id="about" className="py-16 md:py-24 bg-gradient-to-br from-lime-50 via-purple-50 to-yellow-50">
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
            <div className="inline-block px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full">
              🥕 Our Story
            </div>
            
            <h2 className="text-gray-900">
              Nutritious Baby Food That Moms Can Trust
            </h2>
            
            <p className="text-gray-600">
              Busy moms deserve a break. We started Teeny to make feeding your baby easier without sacrificing nutrition. 
              Our certified organic baby food is freeze dried and ready instantly just add water. 
              Pure ingredients, zero preservatives, maximum convenience
            </p>
            
            <div className="grid sm:grid-cols-2 gap-3">
              {values.map((value, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="bg-lime-100 p-1 rounded-full mt-0.5">
                    <Check className="size-4 text-lime-600" />
                  </div>
                  <span className="text-gray-700">{value}</span>
                </div>
              ))}
            </div>
            
            <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white">
              Learn More About Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}