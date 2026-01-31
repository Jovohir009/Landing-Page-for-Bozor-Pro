import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { Button } from '../ui/button';
import { ArrowRight, Store, Package, ShoppingCart } from 'lucide-react';

const Hero = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center bg-white pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <h1
              data-testid="hero-title"
              className="font-['Manrope'] font-bold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight"
            >
              {t.hero.title}
            </h1>
            <p
              data-testid="hero-subtitle"
              className="mt-6 font-['Inter'] text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl"
            >
              {t.hero.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button
                data-testid="hero-primary-cta"
                asChild
                className="bg-slate-900 hover:bg-slate-800 text-white font-['Inter'] font-medium px-8 py-6 text-base rounded-md shadow-sm transition-all duration-200 group"
              >
                <a href="https://app.domain.com/register" target="_blank" rel="noopener noreferrer">
                  {t.hero.cta}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                data-testid="hero-secondary-cta"
                variant="outline"
                onClick={() => {
                  const pricing = document.getElementById('pricing');
                  if (pricing) pricing.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border-slate-200 text-slate-700 hover:bg-slate-50 font-['Inter'] font-medium px-8 py-6 text-base rounded-md transition-all duration-200"
              >
                {t.hero.secondaryCta}
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 flex flex-wrap gap-8 md:gap-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                  <Store className="w-5 h-5 text-slate-700" />
                </div>
                <span className="font-['Inter'] text-sm text-slate-600">{t.stats.businesses}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                  <Package className="w-5 h-5 text-slate-700" />
                </div>
                <span className="font-['Inter'] text-sm text-slate-600">{t.stats.products}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-slate-700" />
                </div>
                <span className="font-['Inter'] text-sm text-slate-600">{t.stats.orders}</span>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80"
                  alt="Business owner using tablet"
                  className="w-full h-auto object-cover"
                  data-testid="hero-image"
                />
              </div>

              {/* Floating Card 1 */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg border border-slate-100 hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-slate-700" />
                  </div>
                  <div>
                    <p className="font-['Manrope'] font-semibold text-slate-900 text-sm">+15</p>
                    <p className="font-['Inter'] text-xs text-slate-500">
                      {language === 'uz' ? "Yangi buyurtmalar" : "Новых заказов"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Card 2 */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-lg border border-slate-100 hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <Package className="w-5 h-5 text-slate-700" />
                  </div>
                  <div>
                    <p className="font-['Manrope'] font-semibold text-slate-900 text-sm">124</p>
                    <p className="font-['Inter'] text-xs text-slate-500">
                      {language === 'uz' ? "Mahsulotlar" : "Товаров"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
