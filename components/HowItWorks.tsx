import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardCheck, Ruler, Wrench, FileCheck2, PlugZap } from 'lucide-react';

interface Step {
  icon: React.ReactNode;
  title: string;
  desc: string;
  image: string;
}

const steps: Step[] = [
  {
    icon: <ClipboardCheck className="w-7 h-7" />,
    title: 'Sopralluogo e analisi consumi',
    desc: "Un tecnico viene a casa tua, analizza il tetto, l'esposizione e le tue bollette. Nessun preventivo a distanza: solo dati reali.",
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1200',
  },
  {
    icon: <Ruler className="w-7 h-7" />,
    title: 'Progettazione su misura',
    desc: "Dimensioniamo l'impianto sui tuoi consumi reali, non sul metro quadro di tetto disponibile. Pannelli, inverter e batteria scelti per massimizzare l'autoconsumo.",
    image: 'https://images.unsplash.com/photo-1592833167665-ebf29d399f57?auto=format&fit=crop&q=80&w=1200',
  },
  {
    icon: <Wrench className="w-7 h-7" />,
    title: 'Installazione in 1-2 giorni',
    desc: 'Una sola squadra dedicata, formata e assicurata. Montaggio staffe, pannelli e inverter senza lasciare cantieri aperti a metà.',
    image: 'https://images.unsplash.com/photo-1611365892117-baa4079d40e8?auto=format&fit=crop&q=80&w=1200',
  },
  {
    icon: <FileCheck2 className="w-7 h-7" />,
    title: 'Pratiche GSE ed Enel incluse',
    desc: 'Ce ne occupiamo interamente noi: connessione, scambio sul posto, incentivi fiscali. Tu non devi compilare un solo modulo.',
    image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&q=80&w=1200',
  },
  {
    icon: <PlugZap className="w-7 h-7" />,
    title: 'Attivazione e monitoraggio',
    desc: "Impianto acceso, contatore attivo, app di monitoraggio consumi configurata. In 30 giorni dal sopralluogo produci la tua energia.",
    image: 'https://images.unsplash.com/photo-1509390144018-eeaf65052242?auto=format&fit=crop&q=80&w=1200',
  },
];

const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            setActiveStep(idx);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );

    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="come-funziona" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="text-brand-600 font-bold tracking-wide uppercase text-sm mb-3">Il Nostro Metodo</h2>
          <h3 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight">
            Dal sopralluogo alla presa di corrente.
            <br />
            <span className="text-gray-300">Un percorso, cinque tappe.</span>
          </h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Sticky visual column */}
          <div className="hidden lg:block relative">
            <div className="sticky top-32 h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStep}
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex gap-2">
                {steps.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 rounded-full flex-1 transition-all duration-500 ${
                      i === activeStep ? 'bg-white' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Steps column */}
          <div className="space-y-24 lg:space-y-32 lg:py-16">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-index={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
                className={`transition-opacity duration-500 ${activeStep === i ? 'lg:opacity-100' : 'lg:opacity-40'}`}
              >
                <div className="lg:hidden mb-6 rounded-2xl overflow-hidden shadow-xl aspect-video">
                  <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                </div>
                <div
                  className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-500 ${
                    activeStep === i ? 'bg-brand-600 text-white' : 'bg-brand-100 text-brand-600'
                  }`}
                >
                  {step.icon}
                </div>
                <h4 className="text-2xl md:text-3xl font-black text-gray-900 mb-3">
                  <span className="text-gray-300 mr-2">0{i + 1}</span>
                  {step.title}
                </h4>
                <p className="text-lg text-gray-600 leading-relaxed max-w-md">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
