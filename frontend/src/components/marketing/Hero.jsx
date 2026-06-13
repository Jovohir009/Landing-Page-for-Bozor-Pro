import React from 'react';
import "../../heroAnimation.css";
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { Button } from '../ui/Button';
import { ArrowRight, Store, Package, ShoppingCart } from 'lucide-react';
import heroImage from "../../assets/home-page.png";

const Hero = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      data-testid="hero-section"
      className="relative min-h-[80vh] md:min-h-[90vh] lg:min-h-screen flex items-center bg-white pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 md:py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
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

            {/* BUTTONS */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">

              <Button
                data-testid="hero-primary-cta"
                asChild
                className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-8 py-6 text-base rounded-md shadow-sm transition-all duration-200 group"
              >
                <a href="https://app.domain.com/register" target="_blank" rel="noopener noreferrer">
                  {t.hero.cta}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"/>
                </a>
              </Button>

              <Button
                data-testid="hero-secondary-cta"
                variant="outline"
                onClick={() => {
                  const pricing = document.getElementById('pricing');
                  if (pricing) pricing.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border-slate-200 text-slate-700 hover:bg-slate-50 font-medium px-8 py-6 text-base rounded-md transition-all duration-200"
              >
                {t.hero.secondaryCta}
              </Button>

            </div>

            {/* STATS */}
            <div className="mt-12 flex flex-wrap gap-8 md:gap-12">

              {/* Businesses (indigo) */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <Store className="w-5 h-5 text-indigo-600"/>
                </div>
                <span className="text-sm text-slate-600">{t.stats.businesses}</span>
              </div>

              {/* Products (emerald) */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Package className="w-5 h-5 text-emerald-600"/>
                </div>
                <span className="text-sm text-slate-600">{t.stats.products}</span>
              </div>

              {/* Orders (amber) */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-amber-600"/>
                </div>
                <span className="text-sm text-slate-600">{t.stats.orders}</span>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="order-1 lg:order-2 relative">

            <div className="relative">

              {/* HERO IMAGE */}
              <div className="hero-image-container -mt-6 lg:mt-0">
                <img
                  src={heroImage}
                  alt="Business owner using tablet"
                  className="w-full h-[320px] sm:h-[420px] md:h-[480px] lg:h-[450px] object-cover"
                />
              </div>

              {/* FLOATING CARD 1 (keep blue) */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg border border-slate-100 float-card-1">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-blue-600"/>
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900 text-sm">+15</p>
                    <p className="text-xs text-slate-500">
                      {language === 'uz' ? "Yangi buyurtmalar" : "Новых заказов"}
                    </p>
                  </div>

                </div>

              </div>

              {/* FLOATING CARD 2 (keep blue) */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-lg border border-slate-100 float-card-2">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Package className="w-5 h-5 text-blue-600"/>
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900 text-sm">124</p>
                    <p className="text-xs text-slate-500">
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