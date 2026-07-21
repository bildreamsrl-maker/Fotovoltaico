import React, { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import Reveal from '../lib/Reveal';
import { Testimonial } from '../types';

interface RawTestimonial {
  id: number;
  name: string;
  rating: number;
  quote: string;
  avatarUrl: string;
  location: string;
}

const reviewPool: RawTestimonial[] = [
  {
    id: 1,
    name: 'Valeria M.',
    rating: 5,
    quote:
      "Temevo mesi di attesa per l'allaccio, invece in 30 giorni esatti l'impianto era acceso e funzionante. Ci hanno seguiti loro per tutte le pratiche GSE, io non ho compilato nulla.",
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150',
    location: 'Brescia',
  },
  {
    id: 2,
    name: 'Marco T.',
    rating: 5,
    quote:
      'Preventivo rispettato al centesimo, nessuna sorpresa finale. La bolletta si è praticamente dimezzata già dal primo mese di produzione.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150',
    location: 'Bergamo',
  },
  {
    id: 3,
    name: 'Elisa F.',
    rating: 5,
    quote:
      "Squadra puntuale e professionale, montaggio pannelli completato in un giorno e mezzo. Il tecnico mi ha spiegato tutto sull'app di monitoraggio dei consumi.",
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150',
    location: 'Milano',
  },
  {
    id: 4,
    name: 'Giacomo E.',
    rating: 5,
    quote:
      "Avevo già ricevuto due preventivi 'fantasma' da altre aziende. Qui invece prezzo bloccato e un referente unico che ha risposto sempre al telefono.",
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150',
    location: 'Brescia',
  },
  {
    id: 5,
    name: 'Chiara P.',
    rating: 5,
    quote:
      "Dal sopralluogo all'attivazione del contatore sono passate esattamente quattro settimane, come da contratto. Servizio impeccabile.",
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150',
    location: 'Bergamo',
  },
  {
    id: 6,
    name: 'Alessandro S.',
    rating: 5,
    quote:
      "Mi hanno seguito anche per la detrazione fiscale del 50%, rendendomi la vita incredibilmente facile. Consigliatissimi.",
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150',
    location: 'Milano',
  },
];

const Testimonials: React.FC = () => {
  const [selected, setSelected] = useState<Testimonial[]>([]);

  useEffect(() => {
    const shuffled = [...reviewPool].sort(() => 0.5 - Math.random());
    setSelected(
      shuffled.slice(0, 3).map((t) => ({
        id: t.id,
        name: t.name,
        rating: t.rating,
        quote: t.quote,
        avatarUrl: t.avatarUrl,
        location: t.location,
      }))
    );
  }, []);

  return (
    <section id="testimonianze" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            Cosa dicono i nostri clienti
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Le opinioni reali di chi ha già scelto il metodo FotovoltaicoPronto a Brescia, Bergamo e Milano.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {selected.map((testimonial, i) => (
            <Reveal key={testimonial.id} delay={i * 0.1}>
              <div className="bg-white text-gray-900 p-8 rounded-2xl shadow-lg relative transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col justify-between h-full">
                <div>
                  <Quote className="absolute top-6 right-6 text-brand-100 w-12 h-12 transform rotate-180" />
                  <div className="flex gap-1 text-accent-400 mb-4">
                    {[...Array(testimonial.rating)].map((_, idx) => (
                      <Star key={idx} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 italic relative z-10">"{testimonial.quote}"</p>
                </div>
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-100">
                  <img
                    src={testimonial.avatarUrl}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-100"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      {testimonial.location}
                    </p>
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

export default Testimonials;
