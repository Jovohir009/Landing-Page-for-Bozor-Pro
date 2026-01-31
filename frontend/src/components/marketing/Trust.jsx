import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { Shield, Lock, Server } from 'lucide-react';

const trustIcons = [Shield, Lock, Server];

const Trust = () => {
  const { language } = useLanguage();
  const content = translations[language].trust;
  const trustItems = content.items;

  return (
    <section
      id="trust"
      data-testid="trust-section"
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2
            data-testid="trust-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl text-slate-900 tracking-tight"
          >
            {content.title}
          </h2>
          <p className="mt-4 font-['Inter'] text-lg text-slate-600">
            {content.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {trustItems.map((item, idx) => {
            const IconComponent = trustIcons[idx];
            return (
              <div
                key={idx}
                data-testid={`trust-item-${idx + 1}`}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-slate-200 transition-colors duration-300">
                  <IconComponent className="w-8 h-8" />
                </div>

                <h3 className="mt-6 font-['Manrope'] font-semibold text-xl text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 font-['Inter'] text-slate-600 leading-relaxed max-w-sm mx-auto">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p
            data-testid="trust-tagline"
            className="font-['Manrope'] text-xl md:text-2xl text-slate-900 font-medium"
          >
            &ldquo;{content.tagline}&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
};

export default Trust;
