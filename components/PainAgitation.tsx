import React from 'react';
import { FileWarning, Clock, PhoneOff } from 'lucide-react';
import Reveal from '../lib/Reveal';

const PainAgitation: React.FC = () => {
  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const pains = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Pratiche Infinite',
      desc: "Il pannello è installato in un giorno, ma per l'allaccio GSE ed Enel passano mesi. Nel frattempo l'impianto resta spento e non produce un solo euro di risparmio.",
    },
    {
      icon: <FileWarning className="w-8 h-8" />,
      title: 'Preventivi Gonfiati',
      desc: 'Il prezzo iniziale sembra conveniente, poi spuntano costi per il quadro elettrico, le staffe, la pratica di scambio sul posto. Il conto finale non torna mai.',
    },
    {
      icon: <PhoneOff className="w-8 h-8" />,
      title: 'Nessuno Risponde Più',
      desc: "Firmato il contratto e incassato l'acconto, l'installatore diventa irraggiungibile. L'impianto resta a metà e tu non sai più a chi rivolgerti.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            Hai paura che il fotovoltaico diventi un cantiere infinito?
          </h2>
          <p className="text-xl text-gray-600">
            Nel settore, purtroppo, è la normalità. Ecco cosa succede di solito affidandosi a installatori improvvisati:
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {pains.map((pain, i) => (
            <Reveal key={pain.title} delay={i * 0.1}>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-full">
                <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6 text-red-600">
                  {pain.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{pain.title}</h3>
                <p className="text-gray-600">{pain.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-16 text-center">
          <button
            onClick={scrollToForm}
            className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-xl text-xl font-bold shadow-lg transform hover:scale-105 transition-all cursor-pointer"
          >
            Basta improvvisazione. C'è il metodo FotovoltaicoPronto.
          </button>
        </Reveal>
      </div>
    </section>
  );
};

export default PainAgitation;
