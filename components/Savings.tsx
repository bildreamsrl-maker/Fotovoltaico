import React from 'react';
import { motion } from 'motion/react';
import { Percent, Repeat, TrendingUp } from 'lucide-react';
import Reveal from '../lib/Reveal';

const Savings: React.FC = () => {
  const benefits = [
    {
      icon: <Percent className="w-6 h-6" />,
      title: 'Detrazione fiscale 50%',
      desc: 'Recuperi metà della spesa in 10 anni tramite dichiarazione dei redditi. Ti seguiamo noi in tutta la pratica.',
    },
    {
      icon: <Repeat className="w-6 h-6" />,
      title: 'Scambio sul posto GSE',
      desc: "L'energia che produci e non consumi viene immessa in rete e rimborsata. Zero sprechi, massimo autoconsumo.",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Aumento del valore immobile',
      desc: "Un impianto certificato migliora la classe energetica e il valore di mercato della tua casa.",
    },
  ];

  return (
    <section id="risparmio" className="py-20 md:py-28 bg-brand-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal direction="left">
            <h2 className="text-brand-400 font-bold tracking-wide uppercase text-sm mb-3">Il Risparmio</h2>
            <h3 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">
              La tua bolletta,
              <br />
              <span className="text-gray-400">prima e dopo.</span>
            </h3>
            <p className="text-lg text-gray-300 mb-10 max-w-md leading-relaxed">
              In media, i nostri clienti abbattono la bolletta elettrica del 65%. L'impianto si ripaga da solo in
              pochi anni, poi produce solo risparmio.
            </p>

            <div className="space-y-8">
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 0.1} direction="none">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-brand-400">
                      {b.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">{b.title}</h4>
                      <p className="text-gray-400 mt-1">{b.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-sm">
              <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">Bolletta media mensile</p>
              <div className="flex items-end gap-8 h-64">
                <div className="flex-1 flex flex-col items-center justify-end h-full">
                  <span className="text-2xl font-black text-white mb-3">180€</span>
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: '100%' }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[80px] bg-gray-600 rounded-t-xl"
                  />
                  <span className="text-xs font-bold text-gray-400 mt-4 uppercase tracking-wider">Prima</span>
                </div>
                <div className="flex-1 flex flex-col items-center justify-end h-full">
                  <span className="text-2xl font-black text-brand-400 mb-3">63€</span>
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: '35%' }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[80px] bg-brand-500 rounded-t-xl"
                  />
                  <span className="text-xs font-bold text-brand-300 mt-4 uppercase tracking-wider">Dopo</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-8 text-center">
                Dato indicativo basato sulla media clienti FotovoltaicoPronto. Il risparmio reale dipende da consumi ed esposizione.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Savings;
