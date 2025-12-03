import { Link } from '@inertiajs/react';
import SectionDivider from '@/Components/SectionDivider';
import { useEffect } from 'react';

const staticProducts = [
  {
    id: 1,
    name: 'Fresh Whole Milk',
    description: 'Farm-fresh whole milk, rich in nutrients and flavor',
    image: '/images/hero.jpg'
  },
  {
    id: 2,
    name: 'Premium Yogurt',
    description: 'Creamy, natural yogurt made from the finest milk',
    image: '/images/hero.jpg'
  },
  {
    id: 3,
    name: 'Artisan Cheese',
    description: 'Handcrafted cheese with authentic Ethiopian flavors',
    image: '/images/hero.jpg'
  }
];

export default function ProductsTeaser() {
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
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-3 text-maleda-blue tracking-tight">
            Our Products
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-maleda-orange to-maleda-green mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
            Premium quality dairy products crafted with care from the finest Ethiopian farms
          </p>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-8 max-w-6xl mx-auto">
          {staticProducts.map((product, index) => (
            <div
              key={product.id}
              className="flex flex-col items-center group observe-fade"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Circular Highlight Background */}
              <div className="relative w-48 h-48 md:w-56 md:h-56 mb-6 flex items-center justify-center">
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
                <div className="relative z-10 w-36 h-48 md:w-40 md:h-56 flex items-center justify-center transform transition-transform duration-300 group-hover:scale-110">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain drop-shadow-xl"
                  />
                </div>
              </div>

              {/* Product Name - Below */}
              <h3 className="text-xl md:text-2xl font-black text-center text-maleda-blue tracking-tight">
                {product.name}
              </h3>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-block bg-maleda-orange hover:bg-orange-600 text-white px-8 py-3 rounded-full text-base md:text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            View All Products →
          </Link>
        </div>
      </div>
      <SectionDivider />
    </section>
  );
}