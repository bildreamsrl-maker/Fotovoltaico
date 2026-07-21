import React from 'react';
import { Zap, Home, TrendingDown, Star } from 'lucide-react';
import { useCountUp } from '../lib/useCountUp';
import Reveal from '../lib/Reveal';

interface StatProps {
  target: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
  decimals?: number;
}

const Stat: React.FC<StatProps> = ({ target, suffix, label, icon, decimals = 0 }) => {
  const { ref, value } = useCountUp(target);
  const displayValue = decimals > 0 ? (value / Math.pow(10, decimals)).toFixed(decimals) : value;
  return (
    <div className="flex flex-col items-center text-center gap-2 px-4">
      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-brand-400 mb-1">
        {icon}
      </div>
      <div className="text-4xl md:text-5xl font-black text-white tracking-tight">
        <span ref={ref}>{displayValue}</span>
        {suffix}
      </div>
      <p className="text-brand-100 font-medium text-sm md:text-base">{label}</p>
    </div>
  );
};

const StatsBar: React.FC = () => {
  return (
    <section className="bg-brand-900 py-16 border-b border-brand-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            <Stat target={850} suffix="+" label="Impianti installati" icon={<Home className="w-6 h-6" />} />
            <Stat target={4200} suffix=" kW" label="Potenza connessa" icon={<Zap className="w-6 h-6" />} />
            <Stat target={65} suffix="%" label="Risparmio medio in bolletta" icon={<TrendingDown className="w-6 h-6" />} />
            <Stat target={49} suffix="/5" label="Valutazione media clienti" icon={<Star className="w-6 h-6" />} decimals={1} />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default StatsBar;
