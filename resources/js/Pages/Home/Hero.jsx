import { Link } from '@inertiajs/react';
import { useEffect } from 'react';

export default function Hero() {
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image */}
      <img 
        src="/images/hero.jpg" 
        alt="Maleda Milk" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>

      {/* Animated Milk Drops */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="milk-drop absolute text-white/30"
            style={{
              left: `${10 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
              animation: 'milk-drop 4s ease-in-out infinite',
            }}
          >
            <svg width="60" height="80" viewBox="0 0 24 36" className="drop-shadow-lg">
              <path d="M12 2 C8 10, 8 16, 12 24 C16 16, 16 10, 12 2" fill="currentColor" />
              <circle cx="12" cy="28" r="4" fill="currentColor" />
            </svg>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative text-center text-white z-10 px-6 max-w-4xl mx-auto">
        <div className="observe-fade">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight drop-shadow-2xl tracking-tight">
            Local Milk.<br />
            <span className="text-maleda-orange">Premium Quality</span> Products.
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-semibold drop-shadow-xl">
            Better Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/products" 
              className="bg-maleda-orange text-white px-8 py-3 rounded-full text-base md:text-lg font-semibold hover:bg-orange-600 transition-all duration-300 shadow-lg"
            >
              Our Products
            </Link>
            <Link 
              href="/about" 
              className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-full text-base md:text-lg font-semibold hover:bg-white/30 transition-all duration-300 shadow-lg"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}