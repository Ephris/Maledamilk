import { Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show/hide header on scroll
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setHeaderVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHeaderVisible(false);
      }
      
      // Change header style when scrolled
      setScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/98 backdrop-blur-xl shadow-lg border-b border-gray-200' 
          : 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100'
      } ${
        headerVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className={`flex justify-between items-center transition-all duration-300 ${
          scrolled ? 'h-20' : 'h-24'
        }`}>
          {/* BIG LOGO LEFT */}
          <Link href="/" className="flex items-center group h-full py-1">
            <img 
              src="/images/logo.png" 
              alt="Maleda Milk" 
              className="h-full w-auto object-contain drop-shadow-lg group-hover:scale-105 transition-all duration-300"
              style={{ 
                maxHeight: scrolled ? '72px' : '88px'
              }}
            />
          </Link>

          {/* NAV RIGHT */}
          <nav className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-maleda-blue text-sm font-semibold hover:text-maleda-orange transition-all duration-300 relative group tracking-wide uppercase"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-maleda-orange transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* MOBILE */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-maleda-blue">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileOpen && (
          <nav className="md:hidden pb-4 bg-white border-t">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-center text-maleda-blue text-base font-semibold hover:text-maleda-orange transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}