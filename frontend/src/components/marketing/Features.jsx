import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { Zap, Shield, Smartphone, BarChart3, Bell, ClipboardList } from 'lucide-react';

const Features = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const icons = [
    <Zap className="w-6 h-6" />,
    <Shield className="w-6 h-6" />,
    <Smartphone className="w-6 h-6" />,
    <BarChart3 className="w-6 h-6" />,
    <Bell className="w-6 h-6" />,
    <ClipboardList className="w-6 h-6" />
  ];

  return (
    <section
      id="features"
      data-testid="features-section"
      className="py-20 md:py-32 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2
            data-testid="features-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl text-slate-900 tracking-tight"
          >
            {t.features.title}
          </h2>
          <p className="mt-4 font-['Inter'] text-lg text-slate-600">
            {t.features.subtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {t.features.list.map((feature, index) => (
            <div
              key={index}
              data-testid={`feature-${index + 1}`}
              className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-slate-200 transition-colors duration-300">
                {icons[index]}
              </div>

              {/* Content */}
              <h3 className="mt-5 font-['Manrope'] font-semibold text-lg text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 font-['Inter'] text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
