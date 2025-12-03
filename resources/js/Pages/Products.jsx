import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import SectionDivider from '@/Components/SectionDivider';
import { useEffect } from 'react';

const staticProducts = [
  {
    id: 1,
    name: 'Fresh Whole Milk',
    description: 'Farm-fresh whole milk, rich in nutrients and natural flavor. Perfect for your daily nutrition needs.',
    image: '/images/hero.jpg'
  },
  {
    id: 2,
    name: 'Premium Yogurt',
    description: 'Creamy, natural yogurt made from the finest milk. Rich in probiotics and authentic taste.',
    image: '/images/hero.jpg'
  },
  {
    id: 3,
    name: 'Artisan Cheese',
    description: 'Handcrafted cheese with authentic Ethiopian flavors. Aged to perfection for exceptional taste.',
    image: '/images/hero.jpg'
  },
  {
    id: 4,
    name: 'Butter',
    description: 'Pure, creamy butter made from fresh cream. Perfect for cooking and baking.',
    image: '/images/hero.jpg'
  },
  {
    id: 5,
    name: 'Cream',
    description: 'Rich, thick cream for your culinary creations. Premium quality guaranteed.',
    image: '/images/hero.jpg'
  },
  {
    id: 6,
    name: 'Skimmed Milk',
    description: 'Low-fat milk option without compromising on taste. Healthy choice for your family.',
    image: '/images/hero.jpg'
  },
  {
    id: 7,
    name: 'Flavored Milk',
    description: 'Delicious flavored milk varieties including chocolate, strawberry, and vanilla.',
    image: '/images/hero.jpg'
  },
  {
    id: 8,
    name: 'Cottage Cheese',
    description: 'Fresh cottage cheese, high in protein and perfect for healthy meals.',
    image: '/images/hero.jpg'
  }
];

export default function Products() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.observe-fade').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      {/* Header Background Image */}
      <div className="pt-14 relative min-h-[300px] flex items-center justify-center overflow-hidden">
        <img 
          src="/images/hero.jpg" 
          alt="Our Products" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative text-4xl md:text-5xl lg:text-6xl font-black text-center text-white drop-shadow-2xl z-10">
          Our Products
        </h1>
      </div>

      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-center text-base md:text-lg text-gray-700 mb-4 max-w-2xl mx-auto leading-relaxed">
              Discover our complete range of premium dairy products, all made with care from the finest Ethiopian milk.
            </p>
            <div className="w-20 h-0.5 bg-gradient-to-r from-maleda-orange to-maleda-green mx-auto rounded-full"></div>
          </div>
          
          {/* Products Grid - Similar to a2milk style */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 md:gap-8 max-w-6xl mx-auto">
            {staticProducts.map((product, index) => (
              <div
                key={product.id}
                className="flex flex-col items-center group observe-fade"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Circular Highlight Background */}
                <div className="relative w-44 h-44 md:w-52 md:h-52 mb-6 flex items-center justify-center">
                  {/* Circular background - light purple/pastel like a2milk */}
                  <div 
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `radial-gradient(circle, rgba(230, 220, 255, 0.4) 0%, rgba(220, 230, 255, 0.3) 50%, rgba(240, 220, 250, 0.2) 100%)`,
                    }}
                  ></div>
                  <div 
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, rgba(240, 230, 255, 0.5) 0%, transparent 70%)`,
                    }}
                  ></div>
                  
                  {/* Product Image - Centered */}
                  <div className="relative z-10 w-32 h-40 md:w-36 md:h-48 flex items-center justify-center transform transition-transform duration-300 group-hover:scale-110">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain drop-shadow-xl"
                    />
                  </div>
                </div>

                {/* Product Name - Below */}
                <h3 className="text-lg md:text-xl font-black text-center text-maleda-blue tracking-tight mb-2">
                  {product.name}
                </h3>
                
                {/* Description - Optional, smaller text */}
                <p className="text-sm text-gray-600 text-center leading-relaxed max-w-xs">
                  {product.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <SectionDivider />
      <Footer />
    </>
  );
}