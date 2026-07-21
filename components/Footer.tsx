import React from 'react';
import { Sun } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <span className="text-2xl font-black text-white tracking-tighter flex items-center gap-2 justify-center md:justify-start mb-2">
            <Sun className="w-6 h-6 text-brand-500" />
            Fotovoltaico<span className="text-brand-500">Pronto</span>
          </span>
          {/* TODO: sostituire con P.IVA e indirizzo reali dell'azienda */}
          <div className="text-sm">
            <p>P.IVA da inserire</p>
            <p>Indirizzo sede da inserire</p>
          </div>
        </div>

        <div className="text-center md:text-right text-sm">
          <p>&copy; {new Date().getFullYear()} FotovoltaicoPronto. Tutti i diritti riservati.</p>
          {/* TODO: collegare Privacy Policy e Cookie Policy reali (es. Iubenda) prima della pubblicazione */}
          <div className="flex justify-center md:justify-end gap-6 mt-3">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
