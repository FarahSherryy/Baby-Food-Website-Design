import { Leaf, Shield, Heart, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: '100% Organic',
    description: 'All our ingredients are certified organic, grown without harmful pesticides or chemicals.',
    color: 'lime',
    bgColor: 'bg-lime-100',
    textColor: 'text-lime-600'
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Rigorously tested and prepared in certified facilities following the highest safety standards.',
    color: 'purple',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-600'
  },
  {
    icon: Heart,
    title: 'Nutrient Rich',
    description: 'Packed with essential vitamins, minerals, and nutrients for your baby\'s healthy development.',
    color: 'pink',
    bgColor: 'bg-pink-100',
    textColor: 'text-pink-600'
  },
  {
    icon: Sparkles,
    title: 'Fresh & Pure',
    description: 'Made fresh with real ingredients, no preservatives, additives, or artificial flavors.',
    color: 'yellow',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-600'
  }
];

export function Features() {
  return (
    <section id="benefits" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-gray-900 mb-4">
            Why Parents Trust Teeny
          </h2>
          <p className="text-gray-600">
            We're committed to providing the healthiest, most nutritious food for your little one
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className={`inline-flex p-3 rounded-xl ${feature.bgColor} mb-4`}>
                  <Icon className={`size-6 ${feature.textColor}`} />
                </div>
                <h3 className="text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}