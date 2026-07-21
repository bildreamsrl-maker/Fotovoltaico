import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import PainAgitation from './components/PainAgitation';
import HowItWorks from './components/HowItWorks';
import Savings from './components/Savings';
import Guarantees from './components/Guarantees';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';
import { PhoneCall } from 'lucide-react';
import { PHONE_TEL } from './components/Header';

function App() {
  React.useEffect(() => {
    document.title = 'FotovoltaicoPronto | Impianto Fotovoltaico Chiavi in Mano';
  }, []);

  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans text-gray-900 bg-white min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        <Hero onCtaClick={scrollToForm} />
        <StatsBar />
        <PainAgitation />
        <HowItWorks />

        {/* Sticky CTA Banner Mobile only */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t p-4 shadow-[0_-5px_10px_rgba(0,0,0,0.1)] flex gap-3">
          <a href={`tel:${PHONE_TEL}`} className="flex-1 bg-brand-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2">
            <PhoneCall className="w-5 h-5" />
            Chiama
          </a>
          <button onClick={scrollToForm} className="flex-[2] bg-accent-500 text-white py-3 rounded-lg font-bold">
            Richiedi Preventivo
          </button>
        </div>

        <Savings />

        <div className="bg-gray-50 pt-20 md:pt-28 pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-12 items-start">
              <div className="lg:col-span-3">
                <Guarantees />
              </div>
              <div className="lg:col-span-2 sticky top-24">
                <LeadForm />
              </div>
            </div>
          </div>
        </div>

        <Testimonials />
        <FAQ />

        <section className="py-20 md:py-28 bg-brand-600 text-center text-white px-4">
          <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">
            Il tuo impianto ti aspetta.
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-brand-100">
            Non rimandare ancora la tua indipendenza energetica. Scopri quanto puoi risparmiare. Il sopralluogo è
            gratuito e senza impegno.
          </p>
          <button
            onClick={scrollToForm}
            className="bg-white text-brand-600 text-xl font-black px-10 py-5 rounded-full shadow-2xl transform hover:scale-105 transition-all"
          >
            PRENOTA IL SOPRALLUOGO ORA
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
