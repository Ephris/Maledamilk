import { Link } from '@inertiajs/react';
import SectionDivider from '@/Components/SectionDivider';
import { useEffect } from 'react';

export default function StoryTeaser() {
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
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <div className="order-2 md:order-1 observe-fade">
            <h2 className="text-3xl md:text-4xl font-black mb-5 text-maleda-blue leading-tight">Our Story</h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4">
              Maleda Milk is committed to bringing you the freshest, highest quality dairy products 
              directly from Ethiopian farms. We work closely with local farmers to ensure sustainable 
              practices and support our community.
            </p>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6">
              Every product we offer is crafted with care, preserving the natural goodness and authentic 
              flavors that make Ethiopian dairy products special.
            </p>
            <Link 
              href="/about" 
              className="inline-block bg-maleda-orange text-white px-6 py-2.5 rounded-full text-sm md:text-base font-semibold hover:bg-orange-600 transition-all duration-300 shadow-md"
            >
              Learn More →
            </Link>
          </div>
          <div className="order-1 md:order-2 observe-fade">
            <img 
              src="/images/hero.jpg" 
              alt="Our Story" 
              className="rounded-2xl shadow-xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Leadership Section - 3 People */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-black text-maleda-blue mb-3">Meet Our Leadership Team</h3>
            <div className="w-16 h-0.5 bg-gradient-to-r from-maleda-orange to-maleda-green mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Alemayehu Maleda',
                title: 'Founder & CEO',
                quote: 'We\'re not just working for today — we\'re building a legacy for the next generation of dairy farmers.',
                image: '/images/hero.jpg'
              },
              {
                name: 'Tigist Bekele',
                title: 'Chief Operating Officer',
                quote: 'Every day brings hard work and long hours, but there\'s nothing more rewarding than caring for our cows and feeding the world.',
                image: '/images/hero.jpg'
              },
              {
                name: 'Solomon Tadesse',
                title: 'Head of Quality Assurance',
                quote: 'We take pride in doing things the right way so everyone can enjoy wholesome dairy.',
                image: '/images/hero.jpg'
              }
            ].map((person, index) => (
              <div key={index} className="observe-fade text-center" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative mb-6 group">
                  <div className="absolute inset-0 bg-gradient-to-br from-maleda-orange/20 to-maleda-green/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative w-48 h-48 mx-auto">
                    <img 
                      src={person.image} 
                      alt={person.name} 
                      className="w-full h-full rounded-full object-cover shadow-xl transform group-hover:scale-105 transition-transform duration-300 border-4 border-white"
                    />
                    <div className="absolute -top-2 -left-2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-2xl text-maleda-orange font-bold">"</span>
                    </div>
                  </div>
                </div>
                <h4 className="text-xl md:text-2xl font-black text-maleda-blue mb-2">{person.name}</h4>
                <p className="text-maleda-orange font-semibold mb-4 text-sm md:text-base">{person.title}</p>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base italic">
                  "{person.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}