import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { UserPlus, Store, Package, Share2, ShoppingBag } from 'lucide-react';

const StepIcon = ({ index }) => {
  const iconClass = "w-6 h-6";
  switch (index) {
    case 0: return <UserPlus className={iconClass} />;
    case 1: return <Store className={iconClass} />;
    case 2: return <Package className={iconClass} />;
    case 3: return <Share2 className={iconClass} />;
    case 4: return <ShoppingBag className={iconClass} />;
    default: return null;
  }
};

const HowItWorks = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="how-it-works"
      data-testid="how-it-works-section"
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2
            data-testid="how-it-works-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl text-slate-900 tracking-tight"
          >
            {t.howItWorks.title}
          </h2>
          <p className="mt-4 font-['Inter'] text-lg text-slate-600">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-0.5 bg-slate-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {t.howItWorks.steps.map((step, index) => (
              <div
                key={index}
                data-testid={`step-${index + 1}`}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Step Number & Icon */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center text-slate-700 group-hover:border-slate-400 group-hover:shadow-md transition-all duration-300">
                  <StepIcon index={index} />
                </div>

                {/* Step Number Badge */}
                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-['Manrope'] font-bold flex items-center justify-center z-20">
                  {index + 1}
                </div>

                {/* Content */}
                <div className="mt-6">
                  <h3 className="font-['Manrope'] font-semibold text-lg text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-['Inter'] text-sm text-slate-600 max-w-[200px] mx-auto">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
