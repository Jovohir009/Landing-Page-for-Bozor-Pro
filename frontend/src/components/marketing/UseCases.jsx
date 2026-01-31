import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { Shirt, ShoppingBasket, Car, Wrench } from 'lucide-react';

const UseCaseIcon = ({ index }) => {
  const iconClass = "w-8 h-8";
  switch (index) {
    case 0: return <Shirt className={iconClass} />;
    case 1: return <ShoppingBasket className={iconClass} />;
    case 2: return <Car className={iconClass} />;
    case 3: return <Wrench className={iconClass} />;
    default: return null;
  }
};

const UseCases = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const caseImages = [
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80",
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80",
    "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80",
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80"
  ];

  return (
    <section
      id="use-cases"
      data-testid="use-cases-section"
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2
            data-testid="use-cases-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl text-slate-900 tracking-tight"
          >
            {t.useCases.title}
          </h2>
          <p className="mt-4 font-['Inter'] text-lg text-slate-600">
            {t.useCases.subtitle}
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {t.useCases.cases.map((useCase, index) => (
            <div
              key={index}
              data-testid={`use-case-${index + 1}`}
              className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={caseImages[index]}
                  alt={useCase.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 -mt-12 relative z-10 shadow-md group-hover:bg-slate-200 transition-colors duration-300">
                  <UseCaseIcon index={index} />
                </div>

                <h3 className="mt-4 font-['Manrope'] font-semibold text-lg text-slate-900">
                  {useCase.title}
                </h3>
                <p className="mt-2 font-['Inter'] text-sm text-slate-600 leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
