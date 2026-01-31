import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { Button } from '../ui/button';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="py-20 md:py-32 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2
            data-testid="pricing-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl text-slate-900 tracking-tight"
          >
            {t.pricing.title}
          </h2>
          <p className="mt-4 font-['Inter'] text-lg text-slate-600">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span
            className={`font-['Inter'] text-sm ${
              !isYearly ? 'text-slate-900 font-medium' : 'text-slate-500'
            }`}
          >
            {t.pricing.monthly}
          </span>
          <button
            data-testid="billing-toggle"
            onClick={() => setIsYearly(!isYearly)}
            className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
              isYearly ? 'bg-slate-900' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                isYearly ? 'translate-x-8' : 'translate-x-1'
              }`}
            />
          </button>
          <span
            className={`font-['Inter'] text-sm ${
              isYearly ? 'text-slate-900 font-medium' : 'text-slate-500'
            }`}
          >
            {t.pricing.yearly}
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div
            data-testid="free-plan-card"
            className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="mb-6">
              <h3 className="font-['Manrope'] font-semibold text-xl text-slate-900">
                {t.pricing.free.name}
              </h3>
              <p className="mt-1 font-['Inter'] text-sm text-slate-500">
                {t.pricing.free.description}
              </p>
            </div>

            <div className="mb-6">
              <span className="font-['Manrope'] font-bold text-4xl text-slate-900">
                {t.pricing.free.price}
              </span>
              <span className="font-['Inter'] text-slate-500 ml-2">
                {t.pricing.free.period}
              </span>
            </div>

            <ul className="space-y-4 mb-8">
              {t.pricing.free.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center">
                    <Check className="w-3 h-3 text-slate-700" />
                  </div>
                  <span className="font-['Inter'] text-slate-600">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              data-testid="free-plan-cta"
              asChild
              variant="outline"
              className="w-full border-slate-200 text-slate-700 hover:bg-slate-50 font-['Inter'] font-medium py-6 rounded-md transition-all duration-200"
            >
              <a href="https://app.domain.com/register" target="_blank" rel="noopener noreferrer">
                {t.pricing.free.cta}
              </a>
            </Button>
          </div>

          {/* Premium Plan */}
          <div
            data-testid="premium-plan-card"
            className="relative bg-white border-2 border-slate-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {/* Popular Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <div className="flex items-center gap-1.5 bg-slate-900 text-white px-4 py-1.5 rounded-full">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-['Inter'] text-xs font-medium">
                  {t.pricing.premium.popular}
                </span>
              </div>
            </div>

            <div className="mb-6 pt-2">
              <h3 className="font-['Manrope'] font-semibold text-xl text-slate-900">
                {t.pricing.premium.name}
              </h3>
              <p className="mt-1 font-['Inter'] text-sm text-slate-500">
                {t.pricing.premium.description}
              </p>
            </div>

            <div className="mb-6">
              <span className="font-['Manrope'] font-bold text-4xl text-slate-900">
                {isYearly ? t.pricing.premium.yearlyPrice : t.pricing.premium.price}
              </span>
              <span className="font-['Inter'] text-slate-500 ml-2">
                {isYearly ? t.pricing.premium.yearlyPeriod : t.pricing.premium.period}
              </span>
            </div>

            <ul className="space-y-4 mb-8">
              {t.pricing.premium.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-slate-900 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-['Inter'] text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              data-testid="premium-plan-cta"
              asChild
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-['Inter'] font-medium py-6 rounded-md transition-all duration-200"
            >
              <a href="https://app.domain.com/register" target="_blank" rel="noopener noreferrer">
                {t.pricing.premium.cta}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
