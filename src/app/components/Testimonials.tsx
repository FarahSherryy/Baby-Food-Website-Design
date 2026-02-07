import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'سارة أحمد',
    role: 'Mother of 8-month old Emma',
    image: 'https://images.unsplash.com/photo-1588495644868-1416d25d8b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJhYnklMjBzbWlsaW5nfGVufDF8fHx8MTc2NTkwNTE3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    text: 'اليوم كنت معجوقة والغدا مأخر واذ في كيس teeny برغل ودجاج. فتحناه بكم ثانية و سخنا المي دقيقتين و صار في وجبة كاملة ولا كأنه محضرة سابقا، والمهم انو ابني كتييير حبن و بقي بس شوي من الوجبة. يعطيكن الف عافية و انشالله بتصيرو من اهم العلامات التجارية.',
    rating: 5
  },
  {
    name: 'محمد خالد',
    role: 'Father of twins, 10 months',
    image: 'https://images.unsplash.com/photo-1588495644868-1416d25d8b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJhYnklMjBzbWlsaW5nfGVufDF8fHx8MTc2NTkwNTE3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    text: 'الوجبة كانت طيبة و أكلتها و حبتهااا. و فكرتكن كتير حلوة بالتوفيق ان شاء الله',
    rating: 5
  },
  {
    name: 'ليلى حسين',
    role: 'Mother of 6-month old Lucas',
    image: 'https://images.unsplash.com/photo-1588495644868-1416d25d8b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJhYnklMjBzbWlsaW5nfGVufDF8fHx8MTc2NTkwNTE3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    text: ' ابني كتيييير حبهم و على اساس يضاينوه خلصوا وبدي جيب بعد.',
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="mb-4" style={{ color: '#1a1a1a' }}>
            Loved by Parents Everywhere
          </h2>
          <p style={{ color: '#595a5a' }}>
            Join the parents who love Teeny, making mealtime joyful and nutritious.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="p-8 rounded-2xl border relative"
              style={{ background: 'linear-gradient(to bottom right, #f0fdf4, #ffffff)', borderColor: '#e0f7f4' }}
            >
              <Quote className="size-10 absolute top-6 right-6" style={{ color: '#2d9687', opacity: 0.2 }} />
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="size-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              
              <p className="mb-6 relative z-10" style={{ color: '#1a1a1a' }}>
                "{testimonial.text}"
              </p>
              
              {/* name, role, and image removed per design — only text and rating shown */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}