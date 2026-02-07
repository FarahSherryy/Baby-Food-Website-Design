import { Leaf, Shield, Heart, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Pure Ingredients',
    description: 'Carefully selected fruits, vegetables, and grains. 100% natural ingredients you can trust.',
    bgColor: '#e0f7f4',
    iconColor: '#2d9687'
  },
  {
    icon: Shield,
    title: 'Steamed and freeze-dried',
    description: 'Gently steamed, carefully freeze-dried. All the goodness locked in.',
    bgColor: '#fef3c7',
    iconColor: '#f49759'
  },
  {
    icon: Heart,
    title: 'Pure & Simple',
    description: ' Only real ingredients, no presevations, additives, oil, salt, sugar, or artificial flavors.',
    bgColor: '#fee2e2',
    iconColor: '#dc2626'
  },
  {
    icon: Sparkles,
    title: 'Varied textures and diverse',
    description: 'Meals crafted with textures and flavors perfect for babies at every stage.',
    bgColor: '#fef3c7',
    iconColor: '#f49759'
  }
];

export function Features() {
  return (
    <section id="benefits" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="mb-4" style={{ color: '#1a1a1a' }}>
            Why Parents Trust Teeny
          </h2>
          <p style={{ color: '#595a5a' }}>
            We're committed to providing the healthiest, most nutritious food for your little one
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="p-6 rounded-2xl border hover:shadow-lg transition-shadow"
                style={{ backgroundColor: '#f9f9f9', borderColor: '#e0e0e0' }}
              >
                <div className="inline-flex p-3 rounded-xl mb-4" style={{ backgroundColor: feature.bgColor }}>
                  <Icon className="size-6" style={{ color: feature.iconColor }} />
                </div>
                <h3 className="mb-2" style={{ color: '#1a1a1a' }}>{feature.title}</h3>
                <p style={{ color: '#595a5a' }}>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}