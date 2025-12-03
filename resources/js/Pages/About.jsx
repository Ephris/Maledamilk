import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import SectionDivider from '@/Components/SectionDivider';
import { useEffect } from 'react';

export default function About() {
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
          alt="About Maleda Milk" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative text-4xl md:text-5xl lg:text-6xl font-black text-center text-white drop-shadow-2xl z-10">
          About Maleda Milk
        </h1>
      </div>

      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          {/* Who We Are Section */}
          <section className="mb-20 max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-black text-center mb-3 text-maleda-blue">Who We Are</h2>
              <div className="w-20 h-0.5 bg-gradient-to-r from-maleda-orange to-maleda-green mx-auto rounded-full mb-4"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4">
                  Maleda Milk is a leading dairy company in Ethiopia, dedicated to providing fresh, 
                  high-quality dairy products to families across the country. We source our milk 
                  directly from local farms, ensuring the highest standards of quality and freshness.
                </p>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  Our commitment to excellence and sustainability drives everything we do. We work 
                  closely with local farmers, supporting their livelihoods while bringing you the 
                  best dairy products Ethiopia has to offer.
                </p>
              </div>
              <div>
                <img 
                  src="/images/hero.jpg" 
                  alt="Who We Are" 
                  className="rounded-2xl shadow-xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </section>

          {/* Vision and Mission Section */}
          <section className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-black text-maleda-blue mb-3">Our Values</h3>
              <div className="w-20 h-0.5 bg-gradient-to-r from-maleda-orange to-maleda-green mx-auto rounded-full"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-maleda-blue to-blue-900 text-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl md:text-2xl font-black mb-3 text-maleda-orange">Our Vision</h3>
                <p className="text-sm md:text-base leading-relaxed">
                  To become Ethiopia's most trusted dairy brand, known for quality, freshness, and 
                  commitment to supporting local communities and sustainable farming practices.
                </p>
              </div>
              <div className="bg-gradient-to-br from-maleda-green to-green-700 text-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl md:text-2xl font-black mb-3 text-maleda-orange">Our Mission</h3>
                <p className="text-sm md:text-base leading-relaxed">
                  To deliver the freshest, highest quality dairy products while supporting local 
                  farmers and contributing to the growth and prosperity of Ethiopian communities.
                </p>
              </div>
            </div>
          </section>

          {/* Leadership Team Section - 3 People */}
          <section className="max-w-6xl mx-auto mt-16 pt-12 border-t border-gray-200">
            <div className="text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-black text-maleda-blue mb-3">Meet Our Leadership Team</h3>
              <div className="w-20 h-0.5 bg-gradient-to-r from-maleda-orange to-maleda-green mx-auto rounded-full"></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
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
                    <div className="relative w-56 h-56 mx-auto">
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
          </section>
        </div>
      </div>
      <SectionDivider />
      <Footer />
    </>
  );
}