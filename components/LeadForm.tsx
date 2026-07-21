import React, { useState } from 'react';
import { Send, Lock } from 'lucide-react';
import Reveal from '../lib/Reveal';

declare global {
  interface Window {
    dataLayer: any[];
  }
  function gtag_report_conversion(url?: string): boolean;
}

const LeadForm: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    const form = e.target as HTMLFormElement;

    fetch('/', {
      method: 'POST',
      body: new FormData(form),
    })
      .then(() => {
        setFormStatus('success');

        if (typeof gtag_report_conversion === 'function') {
          gtag_report_conversion();
        }

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'form_submit_success' });
      })
      .catch(() => {
        alert("Errore durante l'invio del form.");
        setFormStatus('idle');
      });
  };

  if (formStatus === 'success') {
    return (
      <div id="lead-form" className="bg-white rounded-2xl shadow-2xl p-8 text-center border-2 border-green-500">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Send className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Richiesta Inviata!</h3>
        <p className="text-gray-600 mb-6">
          Grazie per averci contattato. Un nostro tecnico ti chiamerà entro 24 ore per fissare il sopralluogo
          gratuito.
        </p>
        <button onClick={() => setFormStatus('idle')} className="text-brand-600 font-bold underline">
          Invia un'altra richiesta
        </button>
      </div>
    );
  }

  return (
    <Reveal direction="right">
      <div id="lead-form" className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        <div className="bg-brand-600 p-6 text-center">
          <h3 className="text-2xl font-bold text-white">Richiedi Sopralluogo Gratuito</h3>
          <p className="text-brand-100 text-sm mt-1">Senza impegno. Ricevi il preventivo in 48h.</p>
        </div>

        <form name="lead" method="POST" data-netlify="true" onSubmit={handleSubmit} className="p-8 space-y-5">
          <input type="hidden" name="form-name" value="lead" />
          <p style={{ display: 'none' }}>
            <label>
              Don't fill this out: <input name="bot-field" />
            </label>
          </p>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Nome e Cognome
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              placeholder="Mario Rossi"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Telefono (Cellulare)
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              placeholder="333 1234567"
            />
          </div>

          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
              Comune dell'immobile
            </label>
            <input
              type="text"
              id="city"
              name="city"
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              placeholder="Es. Brescia, Bergamo, Milano..."
            />
          </div>

          <div>
            <label htmlFor="bill" className="block text-sm font-medium text-gray-700 mb-1">
              Bolletta media mensile (opzionale)
            </label>
            <input
              type="text"
              id="bill"
              name="bill"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              placeholder="Es. 150€"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Note opzionali
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              placeholder="Vorrei valutare anche una batteria di accumulo..."
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={formStatus === 'submitting'}
            className="w-full bg-accent-500 hover:bg-accent-600 text-white font-bold text-lg py-4 rounded-lg shadow-lg transform hover:scale-[1.02] transition-all disabled:opacity-70"
          >
            {formStatus === 'submitting' ? 'Invio in corso...' : 'SÌ, VOGLIO IL PREVENTIVO'}
          </button>

          <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-4">
            <Lock className="w-3 h-3" />
            I tuoi dati sono al sicuro. 100% Privacy, zero spam.
          </div>
        </form>
      </div>
    </Reveal>
  );
};

export default LeadForm;
