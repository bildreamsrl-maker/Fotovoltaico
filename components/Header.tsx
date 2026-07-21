import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Sun } from 'lucide-react';

const PHONE_DISPLAY = '000 000 0000';
const PHONE_TEL = '+390000000000';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { id: 'come-funziona', label: 'Come Funziona' },
    { id: 'risparmio', label: 'Risparmio' },
    { id: 'testimonianze', label: 'Recensioni' },
    { id: 'garanzie', label: 'Garanzie' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur shadow-lg py-3' : 'bg-transparent py-4 lg:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div onClick={scrollToTop} className="cursor-pointer flex items-center gap-2 select-none">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${isScrolled ? 'bg-brand-600 text-white' : 'bg-white/90 text-brand-600'}`}>
            <Sun className="w-5 h-5" />
          </div>
          <span className={`text-xl font-black tracking-tight ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
            Fotovoltaico<span className="text-brand-500">Pronto</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`font-medium hover:text-brand-500 transition-colors ${isScrolled ? 'text-gray-700' : 'text-white lg:text-gray-100'}`}
            >
              {link.label}
            </a>
          ))}

          <div className="flex items-center gap-4">
            <a href={`tel:${PHONE_TEL}`} className={`flex items-center gap-2 font-bold ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              <Phone className="w-5 h-5" />
              {PHONE_DISPLAY}
            </a>
            <button
              onClick={scrollToForm}
              className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2.5 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all"
            >
              Richiedi Preventivo
            </button>
          </div>
        </div>

        <button
          className="md:hidden text-brand-600 bg-white p-2 rounded-md shadow-md"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menu"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white fixed top-[72px] left-0 right-0 bottom-0 z-40 overflow-y-auto">
          <div className="flex flex-col p-6 gap-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-4"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 space-y-4">
              <a href={`tel:${PHONE_TEL}`} className="text-xl font-bold text-brand-600 flex items-center justify-center gap-2 bg-brand-50 py-4 rounded-xl">
                <Phone className="w-6 h-6" />
                Chiama {PHONE_DISPLAY}
              </a>
              <button onClick={scrollToForm} className="bg-accent-500 text-white w-full py-4 rounded-xl font-bold text-xl shadow-lg">
                Richiedi Sopralluogo Gratuito
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
export { PHONE_DISPLAY, PHONE_TEL };
