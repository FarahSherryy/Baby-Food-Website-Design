// import { ImageWithFallback } from './figma/ImageWithFallback';
// import { Button } from './ui/button';
// import { Plus } from 'lucide-react';
// import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

// const products = [
//   {
//     name: 'Pumkin & Carrot',
//     age: '6+ months',
//     price: '$3.80',
//     image: '/images/pumkin&carrot.jpg',
//     images: ['/images/pumkin&carrot.jpg', '/images/pumkincarrot2.jpg'],
//     rating: 4.9,
//     reviews: 245,
//   },
//   {
//     name: 'Burghul with Chicken & Veggies',
//     age: '6+ months',
//     price: '$4.25',
//     image: '/images/burghulwithchicken&veggies.jpg',
//     images: ['/images/burghulwithchicken&veggies.jpg', '/images/chunkies2.jpg'],
//     rating: 4.8,
//     reviews: 189,
//   },
//   {
//     name: 'Cherries & Berries',
//     age: '6+ months',
//     price: '$4.70',
//     image: '/images/cherries&berries.jpg',
//     images: ['/images/cherries&berries.jpg', '/images/cherriesberries2.jpg'],
//     rating: 5.0,
//     reviews: 312,
//   },
//   {
//     name: 'Burghul with Chicken & Veggies',
//     age: '10+ months',
//     price: '$4.25',
//     image: '/images/burghulwithchickenpowder.jpg',
//     images: ['/images/burghulwithchickenpowder.jpg', '/images/veggiespowder.jpg'],
//     rating: 4.9,
//     reviews: 267,
//   },
// ];

// export function Products() {
//   return (
//     <section id="products" className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
//       <div className="container mx-auto px-4">
//         <div className="text-center max-w-3xl mx-auto mb-16">
//           <h2 className="text-gray-900 mb-4">
//             Our Delicious Products
//           </h2>
//           <p className="text-gray-600">
//             Carefully crafted recipes tailored to each stage of your baby's growth
//           </p>
//         </div>
        
//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {products.map((product, index) => (
//             <div 
//               key={index}
//               className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100"
//             >
//               <div className="relative aspect-square overflow-hidden bg-gray-100">
//                 <Carousel className="w-full h-full">
//                   <CarouselContent className="h-full">
//                     {(product as any).images?.length
//                       ? (product as any).images.map((src: string, i: number) => (
//                           <CarouselItem key={i} className="h-full">
//                             <ImageWithFallback
//                               src={src}
//                               alt={`${product.name} ${i + 1}`}
//                               className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
//                             />
//                           </CarouselItem>
//                         ))
//                       : (
//                           <CarouselItem className="h-full">
//                             <ImageWithFallback
//                               src={product.image}
//                               alt={product.name}
//                               className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
//                             />
//                           </CarouselItem>
//                         )}
//                   </CarouselContent>
//                   <CarouselPrevious className="!left-2 bg-white/70 hover:bg-white/90" />
//                   <CarouselNext className="!right-2 bg-white/70 hover:bg-white/90" />
//                 </Carousel>
//                 <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full">
//                   <span className="text-emerald-600">{product.age}</span>
//                 </div>
//               </div>
              
//               <div className="p-6">
//                 <h3 className="text-gray-900 mb-2">{product.name}</h3>
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-900">{product.price}</span>
//                   <Button size="sm" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white">
//                     <Plus className="size-4 mr-1" />
//                     Add
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
        
//         <div className="text-center mt-12">
//           <Button size="lg" variant="outline" className="border-orange-500 text-orange-700 hover:bg-orange-50">
//             Show more details
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// }

import { useEffect, useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Plus, Minus } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { supabase } from '../../lib/supabase';
import { useCart } from '../../hooks/useCart';

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image_url: string;
  category: string;
  created_at: string;
  updated_at: string;
};

type ProductWithImages = Product & { images: string[] };

interface ProductImage {
  product_id: number;
  image_url: string;
  display_order?: number;
}

export function Products() {
  const [products, setProducts] = useState<ProductWithImages[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart, updateQuantity } = useCart();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      // Fetch all products
      const { data: productsData, error: productsError } = await supabase
        .from('products')
        .select('*')
        .order('id');

      if (productsError) throw productsError;

      // Fetch all images
      const { data: imagesData, error: imagesError } = await supabase
        .from('product_images')
        .select('*')
        .order('product_id')
        .order('display_order');

      if (imagesError) throw imagesError;

      // Map images to products
      const productsArray = (productsData || []) as Product[];
      const imagesArray = (imagesData || []) as ProductImage[];

      const productsWithImages: ProductWithImages[] = productsArray.map((product: Product) => {
        const productImages = imagesArray
          .filter((img: ProductImage) => img.product_id === product.id)
          .map((img: ProductImage) => img.image_url);

        return {
          ...product,
          images: productImages.length > 0 ? productImages : [product.image_url],
        };
      });

      setProducts(productsWithImages);
      setError(null);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="products" className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-600">Loading products...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="products" className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </section>
    );
  }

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
          {products.map((product) => (
            <div 
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <Carousel className="w-full h-full">
                  <CarouselContent className="h-full">
                    {product.images.map((imageUrl: string, index: number) => (
                      <CarouselItem key={index} className="h-full">
                        <ImageWithFallback
                          src={imageUrl}
                          alt={`${product.name} ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="!left-2 bg-white/70 hover:bg-white/90" />
                  <CarouselNext className="!right-2 bg-white/70 hover:bg-white/90" />
                </Carousel>
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full">
                  <span className="text-emerald-600">{product.category}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-900 font-semibold">${product.price.toFixed(2)}</span>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white"
                    onClick={() => {
                      setSelectedProduct(product);
                      setQuantity(1);
                      setIsDialogOpen(true);
                    }}
                  >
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

      <Dialog open={isDialogOpen} onOpenChange={(open) => setIsDialogOpen(open)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add to cart</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-gray-700">
              {selectedProduct ? `How many of "${selectedProduct.name}" would you like to add?` : 'Select a product'}
            </p>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 p-0"
              >
                <Minus className="size-4" />
              </Button>
              <Input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value || '1', 10);
                  setQuantity(Number.isNaN(val) ? 1 : Math.max(1, val));
                }}
                className="w-20 text-center"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 p-0"
              >
                <Plus className="size-4" />
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button
              className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white"
              onClick={() => {
                if (!selectedProduct) return;
                addToCart({
                  id: selectedProduct.id,
                  name: selectedProduct.name,
                  price: selectedProduct.price,
                  image_url: selectedProduct.image_url,
                });
                updateQuantity(selectedProduct.id, quantity);
                setIsDialogOpen(false);
                setIsSuccessOpen(true);
              }}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Simple success popup */}
      <Dialog open={isSuccessOpen} onOpenChange={setIsSuccessOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Successfully added to cart</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setIsSuccessOpen(false)} className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white">OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}