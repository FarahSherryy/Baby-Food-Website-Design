import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Plus } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

const products = [
  {
    name: 'Pumkin & Carrot',
    age: '6+ months',
    price: '$3.80',
    image: '/images/pumkin&carrot.jpg',
    images: ['/images/pumkin&carrot.jpg', '/images/pumkincarrot2.jpg'],
    rating: 4.9,
    reviews: 245,
  },
  {
    name: 'Burghul with Chicken & Veggies',
    age: '6+ months',
    price: '$4.25',
    image: '/images/burghulwithchicken&veggies.jpg',
    images: ['/images/burghulwithchicken&veggies.jpg', '/images/chunkies2.jpg'],
    rating: 4.8,
    reviews: 189,
  },
  {
    name: 'Cherries & Berries',
    age: '6+ months',
    price: '$4.70',
    image: '/images/cherries&berries.jpg',
    images: ['/images/cherries&berries.jpg', '/images/cherriesberries2.jpg'],
    rating: 5.0,
    reviews: 312,
  },
  {
    name: 'Burghul with Chicken & Veggies',
    age: '10+ months',
    price: '$4.25',
    image: '/images/burghulwithchickenpowder.jpg',
    images: ['/images/burghulwithchickenpowder.jpg', '/images/veggiespowder.jpg'],
    rating: 4.9,
    reviews: 267,
  },
];

export function Products() {
  return (
    <section id="products" className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-gray-900 mb-4">
            Our Delicious Products
          </h2>
          <p className="text-gray-600">
            Carefully crafted recipes tailored to each stage of your baby's growth
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <Carousel className="w-full h-full">
                  <CarouselContent className="h-full">
                    {(product as any).images?.length
                      ? (product as any).images.map((src: string, i: number) => (
                          <CarouselItem key={i} className="h-full">
                            <ImageWithFallback
                              src={src}
                              alt={`${product.name} ${i + 1}`}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </CarouselItem>
                        ))
                      : (
                          <CarouselItem className="h-full">
                            <ImageWithFallback
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </CarouselItem>
                        )}
                  </CarouselContent>
                  <CarouselPrevious className="!left-2 bg-white/70 hover:bg-white/90" />
                  <CarouselNext className="!right-2 bg-white/70 hover:bg-white/90" />
                </Carousel>
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full">
                  <span className="text-emerald-600">{product.age}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-gray-900 mb-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-gray-900">{product.price}</span>
                  <Button size="sm" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white">
                    <Plus className="size-4 mr-1" />
                    Add
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="border-orange-500 text-orange-700 hover:bg-orange-50">
            Show more details
          </Button>
        </div>
      </div>
    </section>
  );
}