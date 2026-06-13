import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import {
  Zap,
  Shield,
  BarChart3,
  Bell,
  ClipboardList,
  ArrowRight
} from 'lucide-react';

const featureIcons = [
  Zap,
  Shield,
  BarChart3,
  Bell,
  ClipboardList
];

const colorStyles = [
  { color: "text-blue-500", bg: "bg-blue-100" },
  { color: "text-violet-500", bg: "bg-violet-100" },
  { color: "text-amber-500", bg: "bg-amber-100" },
  { color: "text-pink-500", bg: "bg-pink-100" },
  { color: "text-indigo-500", bg: "bg-indigo-100" }
];

const Features = () => {
  const { language } = useLanguage();
  const content = translations[language].features;

  const featureList = content.list.filter(
    f =>
      !f.title.toLowerCase().includes("mobil") &&
      !f.title.toLowerCase().includes("мобиль")
  );

  return (
    <section
      id="features"
      data-testid="features-section"
      className="py-20 relative overflow-hidden bg-white
      bg-[radial-gradient(circle,rgba(0,0,0,0.05)_1.3px,transparent_1.3px)]
      [background-size:14px_14px]"
    >

      {/* subtle gradient background accent (from reference style) */}
      <div className="absolute inset-0 -z-10 pointer-events-none">

        <div className="absolute top-0 left-[10%] w-[500px] h-[500px] bg-blue-200/25 blur-[140px] rounded-full" />

        <div className="absolute top-[40%] right-[5%] w-[400px] h-[400px] bg-indigo-200/20 blur-[140px] rounded-full" />

        <div className="absolute bottom-[10%] left-[25%] w-[450px] h-[450px] bg-blue-100/25 blur-[140px] rounded-full" />

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <h2
            data-testid="features-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 tracking-tight"
          >
            {content.title}
          </h2>

          <p className="mt-4 font-['Inter'] text-lg md:text-xl text-slate-600">
            {content.subtitle}
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {/* Feature Cards */}
          {featureList.map((feature, idx) => {
            const IconComponent = featureIcons[idx % featureIcons.length];
            const style = colorStyles[idx % colorStyles.length];

            return (
              <div
                key={idx}
                data-testid={`feature-${idx + 1}`}
                className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >

                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center ${style.bg} mb-5 transition-transform duration-300 group-hover:scale-110`}
                >
                  <IconComponent className={`w-7 h-7 ${style.color}`} />
                </div>

                <h3 className="font-['Manrope'] font-semibold text-lg text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-2 font-['Inter'] text-slate-600 leading-relaxed">
                  {feature.description}
                </p>

              </div>
            );
          })}

          {/* CTA Card */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-center">

            <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
              <ArrowRight className="h-6 w-6 text-blue-600" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2">
              {content.ctaTitle}
            </h3>

            <p className="text-slate-600 mb-6">
              {content.ctaSubtitle}
            </p>

            <button className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold px-5 py-3 rounded-full hover:bg-blue-700 transition-all duration-300">
              {content.ctaButton}
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;