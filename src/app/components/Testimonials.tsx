import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'سارة أحمد',
    role: 'Mother of 8-month old Emma',
    image: 'https://images.unsplash.com/photo-1588495644868-1416d25d8b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJhYnklMjBzbWlsaW5nfGVufDF8fHx8MTc2NTkwNTE3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    text: 'Teeny has been a lifesaver! Emma loves every flavor, and I love knowing she\'s getting pure, organic nutrition. The convenience is unbeatable!',
    rating: 5
  },
  {
    name: 'محمد خالد',
    role: 'Father of twins, 10 months',
    image: 'https://images.unsplash.com/photo-1588495644868-1416d25d8b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJhYnklMjBzbWlsaW5nfGVufDF8fHx8MTc2NTkwNTE3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    text: 'As a busy parent of twins, having healthy, ready-to-serve food is essential. The quality is outstanding, and my boys can\'t get enough!',
    rating: 5
  },
  {
    name: 'ليلى حسين',
    role: 'Mother of 6-month old Lucas',
    image: 'https://images.unsplash.com/photo-1588495644868-1416d25d8b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJhYnklMjBzbWlsaW5nfGVufDF8fHx8MTc2NTkwNTE3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    text: 'I was worried about starting solids, but Teeny made it so easy. Lucas is thriving, and I trust every ingredient completely.',
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-gray-900 mb-4">
            Loved by Parents Everywhere
          </h2>
          <p className="text-gray-600">
            Join thousands of happy parents who trust Teeny for their baby's nutrition
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border border-purple-100 relative"
            >
              <Quote className="size-10 text-purple-200 absolute top-6 right-6" />
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="size-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 relative z-10">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-full overflow-hidden bg-gray-200">
                  <ImageWithFallback 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}