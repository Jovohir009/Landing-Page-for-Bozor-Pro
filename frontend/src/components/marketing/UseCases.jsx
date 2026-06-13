import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { Shirt, ShoppingBasket, Car, Store } from 'lucide-react';
import storeImg from "../../assets/store.png";
import carProductsImg from "../../assets/car-products.png";
import storesImg from "../../assets/stores.png";

const useCaseIcons = [Shirt, ShoppingBasket, Car, Store];

const caseImages = [
  storeImg,
  "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80",
  carProductsImg,
  storesImg
];

const iconStyles = [
  { color: "text-blue-500", bg: "bg-blue-100" },
  { color: "text-emerald-500", bg: "bg-emerald-100" },
  { color: "text-amber-500", bg: "bg-amber-100" },
  { color: "text-violet-500", bg: "bg-violet-100" }
];

const UseCases = () => {
  const { language } = useLanguage();
  // Safe fallback if translation is missing
  const content = translations[language]?.useCases || translations.uz.useCases;
  const cases = content?.cases || [];

  return (
    <section
      id="use-cases"
      data-testid="use-cases-section"
      className="py-16 md:py-19 lg:py-25 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2
            data-testid="use-cases-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 tracking-tight"
          >
            {content.title}
          </h2>
          <p className="mt-4 font-['Inter'] text-xl md:text-2xl text-slate-600">
            {content.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {cases.map((useCase, idx) => {
            const IconComponent = useCaseIcons[idx % useCaseIcons.length];
            const style = iconStyles[idx % iconStyles.length];

            return (
              <div
                key={idx}
                data-testid={`use-case-${idx + 1}`}
                className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={caseImages[idx]}
                    alt={useCase.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl ${style.bg} flex items-center justify-center ${style.color} -mt-12 relative z-10 shadow-md transition-all duration-300 group-hover:scale-110`}
                  >
                    <IconComponent className="w-7 h-7" />
                  </div>

                  <h3 className="mt-4 font-['Manrope'] font-semibold text-lg text-slate-900">
                    {useCase.title}
                  </h3>
                  <p className="mt-2 font-['Inter'] text-sm text-slate-600 leading-relaxed">
                    {useCase.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UseCases;