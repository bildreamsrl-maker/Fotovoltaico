import React from 'react';
import { ShieldCheck, BadgeEuro, Award } from 'lucide-react';
import Reveal from '../lib/Reveal';

const Guarantees: React.FC = () => {
  return (
    <section id="garanzie" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal direction="left" className="order-2 md:order-1">
            <img
              src="https://images.unsplash.com/photo-1548611716-3e0392b3a5b3?auto=format&fit=crop&q=80&w=900"
              alt="Installatore al lavoro su pannelli fotovoltaici"
              className="rounded-3xl shadow-2xl object-cover h-full min-h-[400px] w-full"
            />
          </Reveal>

          <Reveal direction="right" className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">
              Perché fidarsi di FotovoltaicoPronto?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Non siamo procacciatori che rivendono il lavoro a terzi. Seguiamo ogni impianto con una squadra
              interna, dal primo sopralluogo all'attivazione del contatore.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Garanzia sui Tempi</h3>
                  <p className="text-gray-600">
                    Se ritardiamo l'attivazione oltre i termini contrattuali, ti riconosciamo una penale per ogni
                    giorno di ritardo. È scritto nel contratto.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center">
                  <BadgeEuro className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Pagamenti a Stati di Avanzamento</h3>
                  <p className="text-gray-600">
                    Non chiediamo l'intero importo in anticipo. Paghi a SAL: progettazione, installazione,
                    attivazione. Solo per lavoro effettivamente svolto.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent-100 text-accent-600 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Componenti Tier 1 certificati</h3>
                  <p className="text-gray-600">
                    Solo pannelli e inverter di primaria fascia, con 25 anni di garanzia sulla produzione e 10 anni
                    sui componenti.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Guarantees;
