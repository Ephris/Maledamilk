import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import SectionDivider from '@/Components/SectionDivider';
import { useForm } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Contact() {
  const { data, setData, post, processing, reset } = useForm({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Intersection Observer for animations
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

  const submit = (e) => {
    e.preventDefault();
    post('/contact', {
      onSuccess: () => {
        setSubmitted(true);
        reset();
        setTimeout(() => setSubmitted(false), 5000);
      }
    });
  };

  return (
    <>
      <Header />
      {/* Header Background Image */}
      <div className="pt-14 relative min-h-[300px] flex items-center justify-center overflow-hidden">
        <img 
          src="/images/hero.jpg" 
          alt="Contact Us" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative text-4xl md:text-5xl lg:text-6xl font-black text-center text-white drop-shadow-2xl z-10">
          Contact Us
        </h1>
      </div>

      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-black text-maleda-blue mb-3">Get in Touch</h2>
              <div className="w-20 h-0.5 bg-gradient-to-r from-maleda-orange to-maleda-green mx-auto rounded-full"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-10 mb-12">
              {/* Contact Information */}
              <div className="space-y-6 observe-fade">
                <div>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
                    We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                  </p>
                </div>
                
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="bg-maleda-orange rounded-full p-3 flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-maleda-blue mb-1">Phone</h3>
                      <a href="tel:+251911223344" className="text-sm md:text-base text-gray-700 hover:text-maleda-orange transition">
                        +251 911 223 344
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-maleda-green rounded-full p-3 flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-maleda-blue mb-1">Email</h3>
                      <a href="mailto:info@maledamilk.com" className="text-sm md:text-base text-gray-700 hover:text-maleda-orange transition">
                        info@maledamilk.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-maleda-blue rounded-full p-3 flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-maleda-blue mb-1">Location</h3>
                      <p className="text-sm md:text-base text-gray-700">Addis Ababa, Ethiopia</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 observe-fade">
                <h2 className="text-2xl font-black text-maleda-blue mb-6">Send us a Message</h2>
                {submitted && (
                  <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg text-sm">
                    Thank you! Your message has been sent successfully.
                  </div>
                )}
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      value={data.name} 
                      onChange={e => setData('name', e.target.value)} 
                      className="w-full p-3 border-2 border-gray-300 rounded-lg text-sm focus:border-maleda-orange focus:outline-none transition-colors" 
                      required 
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      value={data.email} 
                      onChange={e => setData('email', e.target.value)} 
                      className="w-full p-3 border-2 border-gray-300 rounded-lg text-sm focus:border-maleda-orange focus:outline-none transition-colors" 
                      required 
                    />
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      placeholder="Your Phone (Optional)" 
                      value={data.phone} 
                      onChange={e => setData('phone', e.target.value)} 
                      className="w-full p-3 border-2 border-gray-300 rounded-lg text-sm focus:border-maleda-orange focus:outline-none transition-colors" 
                    />
                  </div>
                  <div>
                    <textarea 
                      placeholder="Your Message" 
                      value={data.message} 
                      onChange={e => setData('message', e.target.value)} 
                      rows="5" 
                      className="w-full p-3 border-2 border-gray-300 rounded-lg text-sm focus:border-maleda-orange focus:outline-none transition-colors resize-none" 
                      required
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={processing} 
                    className="w-full bg-maleda-orange text-white py-3 rounded-lg text-base font-semibold hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processing ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SectionDivider />
      <Footer />
    </>
  );
}