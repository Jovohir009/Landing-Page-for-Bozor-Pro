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

const stepStyles = [
  {
    color: "text-blue-500",
    border: "border-blue-300",
    hoverBg: "group-hover:bg-blue-50"
  },
  {
    color: "text-violet-500",
    border: "border-violet-300",
    hoverBg: "group-hover:bg-violet-50"
  },
  {
    color: "text-pink-500",
    border: "border-pink-300",
    hoverBg: "group-hover:bg-pink-50"
  },
  {
    color: "text-amber-500",
    border: "border-amber-300",
    hoverBg: "group-hover:bg-amber-50"
  },
  {
    color: "text-emerald-500",
    border: "border-emerald-300",
    hoverBg: "group-hover:bg-emerald-50"
  }
];

const HowItWorks = () => {
  const { language } = useLanguage();
  const content = translations[language].howItWorks;
  const steps = content.steps;

  return (
    <section
      id="how-it-works"
      data-testid="how-it-works-section"
      className="py-20 md:py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2
            data-testid="how-it-works-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 tracking-tight"
          >
            {content.title}
          </h2>

          <p className="mt-6 font-['Inter'] text-xl md:text-2xl text-slate-600">
            {content.subtitle}
          </p>
        </div>


        <div className="relative">

          {/* connecting line */}
          <div className="hidden lg:block absolute top-20 left-[10%] right-[10%] h-0.5 bg-slate-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-4">

            {steps.map((step, idx) => {
              const IconComponent = stepIcons[idx];
              const style = stepStyles[idx];

              return (
                <div
                  key={idx}
                  data-testid={`step-${idx + 1}`}
                  className="relative flex flex-col items-center text-center group transition-all duration-300"
                >

                  {/* Circle */}
                  <div
                    className={`
                    relative z-10
                    w-20 h-20
                    rounded-full
                    bg-white
                    border-2
                    ${style.border}
                    flex items-center justify-center
                    ${style.color}
                    ${style.hoverBg}
                    transition-all duration-300
                    group-hover:shadow-xl
                    group-hover:-translate-y-3
                    group-hover:scale-110
                  `}
                  >
                    <IconComponent className="w-7 h-7 transition-transform duration-300 group-hover:scale-125" />
                  </div>


                  {/* Number */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-['Manrope'] font-bold flex items-center justify-center z-20 shadow-sm">
                    {idx + 1}
                  </div>


                  {/* Text */}
                  <div className="mt-7 transition-all duration-300 group-hover:-translate-y-1">
                    <h3 className="font-['Manrope'] font-semibold text-lg text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-2 font-['Inter'] text-sm text-slate-600 max-w-[210px] mx-auto">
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