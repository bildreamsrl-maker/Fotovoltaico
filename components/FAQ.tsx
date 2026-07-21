import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Reveal from '../lib/Reveal';

const faqData = [
  {
    question: "Davvero l'impianto è pronto in 30 giorni?",
    answer:
      'In media sì, dal sopralluogo all\'attivazione del contatore. La posa dei pannelli richiede 1-2 giorni: il resto del tempo serve per le pratiche GSE ed Enel, che gestiamo interamente noi in parallelo.',
  },
  {
    question: 'Il prezzo è davvero fisso o ci sono sorprese?',
    answer:
      'Il prezzo è bloccato al momento della firma. Il sopralluogo tecnico anticipa ogni criticità (quadro elettrico, staffe, tipo di tetto), così il preventivo che firmi è la cifra esatta che pagherai.',
  },
  {
    question: 'Chi si occupa delle pratiche GSE e della detrazione fiscale?',
    answer:
      "Ce ne occupiamo noi dall'inizio alla fine: connessione, scambio sul posto e documentazione per la detrazione fiscale del 50%. Tu ricevi solo i documenti da firmare.",
  },
  {
    question: 'Lavorate solo a Brescia, Bergamo e Milano?',
    answer:
      'Operiamo stabilmente in queste tre province e nell\'hinterland circostante. Essendo un\'azienda con squadre locali, garantiamo assistenza rapida e presenza costante sul territorio.',
  },
  {
    question: "Cosa succede se un pannello si guasta dopo anni?",
    answer:
      'Pannelli e inverter sono coperti da garanzia del produttore (fino a 25 anni sui pannelli). Inoltre offriamo assistenza diretta per qualsiasi intervento in garanzia, senza doverti rivolgere a terzi.',
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-black text-center text-gray-900 mb-12 tracking-tight">
            Domande Frequenti
          </h2>
        </Reveal>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.05}>
              <div className="bg-gray-50 rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none hover:bg-gray-100 transition-colors"
                >
                  <span className="font-bold text-gray-900 text-lg">{item.question}</span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-brand-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                    {item.answer}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
