import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../lib/translations";
import { Shield, Lock, Server } from "lucide-react";

// Pair each icon with a specific color theme matching your vibrant style
const trustFeatures = [
  {
    Icon: Shield,
    // Blue theme
    colorClass:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:shadow-blue-200/50",
  },
  {
    Icon: Lock,
    // Purple theme
    colorClass:
      "bg-purple-50 text-purple-600 group-hover:bg-purple-100 group-hover:shadow-purple-200/50",
  },
  {
    Icon: Server,
    // Emerald/Green theme
    colorClass:
      "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100 group-hover:shadow-emerald-200/50",
  },
];

const Trust = () => {
  const { language } = useLanguage();
  const content = translations[language].trust;
  const trustItems = content.items;

  return (
    <section
      id="trust"
      data-testid="trust-section"
      className="py-12 md:py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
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
            // Safely fall back to the first style if there are more items than icons
            const feature = trustFeatures[idx] || trustFeatures[0];
            const IconComponent = feature.Icon;

            return (
              <div
                key={idx}
                data-testid={`trust-item-${idx + 1}`}
                className="text-center group cursor-pointer"
              >
                {/* Icon Container with new colors and hover animations */}
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center transition-all duration-300 ease-out transform group-hover:-translate-y-2 group-hover:shadow-lg ${feature.colorClass}`}
                >
                  <IconComponent className="w-8 h-8 transition-transform duration-300 ease-out group-hover:scale-110" />
                </div>

                <h3 className="mt-6 font-['Manrope'] font-semibold text-xl text-slate-900 transition-colors duration-300 group-hover:text-slate-700">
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
