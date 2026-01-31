import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { UserPlus, Store, Package, Share2, ShoppingBag } from 'lucide-react';

const stepIcons = [
  UserPlus,
  Store,
  Package,
  Share2,
  ShoppingBag
];

const HowItWorks = () => {
  const { language } = useLanguage();
  const content = translations[language].howItWorks;
  const steps = content.steps;

  return (
    <section
      id="how-it-works"
      data-testid="how-it-works-section"
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2
            data-testid="how-it-works-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl text-slate-900 tracking-tight"
          >
            {content.title}
          </h2>
          <p className="mt-4 font-['Inter'] text-lg text-slate-600">
            {content.subtitle}
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-0.5 bg-slate-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, idx) => {
              const IconComponent = stepIcons[idx];
              return (
                <div
                  key={idx}
                  data-testid={`step-${idx + 1}`}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="relative z-10 w-16 h-16 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center text-slate-700 group-hover:border-slate-400 group-hover:shadow-md transition-all duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-['Manrope'] font-bold flex items-center justify-center z-20">
                    {idx + 1}
                  </div>

                  <div className="mt-6">
                    <h3 className="font-['Manrope'] font-semibold text-lg text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 font-['Inter'] text-sm text-slate-600 max-w-[200px] mx-auto">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
