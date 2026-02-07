import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { HelpCircle } from 'lucide-react';

const faqItems = [
  {
    question: 'Why Choose Teeny Freeze-Dried Meals?',
    answer: 'Teeny meals gently freeze-dry real fruits, vegetables, and grains to lock in over 95% of their natural nutrients, flavors, and textures. With no added preservatives or artificial ingredients, they\'re safe for sensitive tummies and allergies. Lightweight, portable, and mess-free, Teeny makes nutritious, wholesome feeding easy — anytime, anywhere.'
  },
  {
    question: 'What Makes Teeny a Good Choice?',
    answer: 'Teeny meals are made with 100% natural fruits, vegetables, and grains, gently freeze-dried to preserve nutrients and flavor. Safe, convenient, and mess-free, they make baby-led weaning easy and enjoyable — for little eaters and busy parents alike.'
  },
  {
    question: 'How Do I Prepare Teeny Meals?',
    answer: 'Teeny meals are ready to eat! Just add the amount of water indicated on the pouch — no cooking required. Mealtime is quick, convenient, and packed with wholesome nutrition.'
  },
  {
    question: 'Can Teeny Meals Serve More Than One Meal?',
    answer: 'Each Teeny pouch is designed for one serving, but it can be shared or split if needed. To avoid contamination, do not put a spoon directly into the pouch — pour the contents into a bowl, add water, and mix. Close the pouch tightly using its built-in zipper.'
  },
  {
    question: 'How to Store Teeny Products?',
    answer: 'Store Teeny products in a cool, dry place at room temperature to keep them fresh and full of goodness.'
  }
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-16 md:py-24 overflow-hidden" style={{ background: 'linear-gradient(to bottom right, #f5f3ff, #ffffff, #fffbeb)' }}>
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-20 animate-pulse" style={{ background: 'linear-gradient(to right, #a7ddd4,#fef3c7)' }} />
      <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full blur-3xl opacity-20 animate-pulse" style={{ background: 'linear-gradient(to right, #f49759, #fbbf24)' }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <HelpCircle className="size-8" style={{ color: '#f49759' }} />
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold" style={{ background: 'linear-gradient(to right, #fef3c7, #fee2e2)', color: '#f49759' }}>
              Questions & Answers
            </span>
          </div>
          <h2 className="mb-4 text-4xl md:text-5xl font-bold" style={{ background: 'linear-gradient(to right, #2d9687, #f49759)', backgroundClip: 'text', color: 'transparent' }}>
            Frequently Asked Questions
          </h2>
          <p className="text-lg" style={{ color: '#595a5a' }}>
            Everything you need to know about Teeny meals and how to make mealtime easier for your family.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="group bg-white border-2 rounded-xl px-6 py-4 shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out"
                style={{ borderColor: 'transparent', backgroundColor: '#ffffff' }}
              >
                <AccordionTrigger className="font-bold text-lg transition-all duration-300" style={{ color: '#1a1a1a' }}>
                  <span className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white font-bold text-sm group-hover:scale-110 transition-transform" style={{ background: 'linear-gradient(to bottom right, #f49759, #dc2626)' }}>
                      {index + 1}
                    </span>
                    <span>{item.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pt-6 pb-2 text-base leading-relaxed mt-4" style={{ color: '#1a1a1a', borderTop: '2px solid #e0f7f4' }}>
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Decorative dots */}
        <div className="flex justify-center gap-2 mt-12">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                backgroundColor: i < 2 
                  ? '#2d9687' 
                  : i === 2
                  ? '#f49759'
                  : i === 3
                  ? '#fbbf24'
                  : '#dc2626'
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
