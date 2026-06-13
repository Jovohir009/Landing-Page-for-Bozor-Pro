import React from "react";
import StoreBanner from "../../assets/StoreBanner.png";

import {
  SearchIcon,
  ChevronRightIcon,
  ShoppingCart,
  Menu,
  Heart,
} from "lucide-react";

import { Button } from "../ui/Button";
import { useLanguage } from "../../context/LanguageContext";
import { translations, t } from "../../lib/translations";

export default function StorefrontPreview() {
  const { language } = useLanguage();

  const rawProducts = t(translations, language, "storefront.products");
  const products = Array.isArray(rawProducts) ? rawProducts : [];

  return (
    <section className="relative pt-6 pb-10 lg:pt-16 lg:pb-32 bg-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          {/* LEFT SIDE */}
          <div className="max-w-2xl mx-auto lg:mx-0 pt-2 lg:pt-20">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 border border-blue-200 text-sm font-medium mb-6 animate-bluePulse">
              <span className="flex h-2 w-2 rounded-full bg-blue-700 shadow-sm"></span>
              {t(translations, language, "storefront.mockup.badge") ||
                "Yangi Imkoniyatlar"}
            </div>

            {/* Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5 text-slate-900 leading-[1.1]">
              {t(translations, language, "storefront.title") ||
                "Biznesingiz uchun zamonaviy onlayn do'konlar"}
            </h2>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">
              {t(translations, language, "storefront.subtitle") ||
                "Barcha mahsulotlaringiz uchun yagona savdo platformasi."}
            </p>

            {/* Features */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-4 mb-10">
              {(
                t(translations, language, "storefront.features") || [
                  "Har qanday qurilmada mukammal ishlaydi",
                  "Tezkor sahifa yuklash vaqti",
                  "Mahsulotlaringizni ajoyib ko'rsatadigan sahifalar",
                  "To‘lovlar ham vebsayt ichida amalga oshiriladi",
                ]
              )
                .slice(0, 4)
                .map((item, i) => (
                  <li key={i} className="flex items-start group cursor-pointer">
                    {/* Blue Circle Container - Animation removed, only color change remains */}
                    <div className="mr-3 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 transition-colors duration-300 ease-in-out group-hover:bg-blue-700 group-hover:text-white shadow-sm">
                      <ChevronRightIcon
                        className="h-4 w-4 ml-0.5"
                        strokeWidth={2.5}
                      />
                    </div>

                    <span className="text-slate-700 group-hover:text-slate-900 transition-colors duration-300 font-medium text-sm md:text-base leading-snug pt-1">
                      {item}
                    </span>
                  </li>
                ))}
            </ul>

            {/* Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="h-14 px-8 text-base bg-slate-900 hover:bg-slate-800 text-white shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 rounded-xl"
              >
                {t(translations, language, "storefront.button") ||
                  "Shablon namunalarini ko'rish"}
              </Button>
            </div>
          </div>

          {/* RIGHT SIDE PHONE */}
          <div className="flex justify-center lg:justify-end relative mt-12 md:mt-16 lg:mt-0">
            <div className="relative w-[300px] md:w-[320px] h-[620px] md:h-[650px]">
              <div className="absolute inset-0 rounded-[3rem] border-[12px] border-slate-900 shadow-2xl bg-white overflow-hidden flex flex-col">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-3xl z-30" />

                <div className="flex-1 overflow-y-auto bg-slate-50 no-scrollbar pt-1 sm:pt-6 pb-20 relative">
                  {/* Header — no sticky */}
                  <header className="px-5 pt-2 pb-2 sm:pt-4 sm:pb-4 bg-slate-50 border-b border-slate-300 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Menu className="h-5 w-5 text-slate-700" />
                      <h1 className="font-semibold text-slate-900 text-xs md:text-sm tracking-tight">
                        {t(
                          translations,
                          language,
                          "storefront.mockup.storeName",
                        ) || "Sizning Do'koningiz"}
                      </h1>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Search */}
                      <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <SearchIcon className="h-4 w-4 text-slate-700" />
                      </button>

                      {/* Wishlist */}
                      <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
                        <Heart className="h-4 w-4 text-slate-700" />
                      </button>

                      {/* Cart */}
                      <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
                        <ShoppingCart className="h-4 w-4 text-slate-700" />

                        {/* Badge (optional but important) */}
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                          2
                        </span>
                      </button>
                    </div>
                  </header>

                  {/* Banner */}
                  <div className="px-4 pt-0 pb-4 sm:py-4">
                    <div className="w-full h-32 rounded-2xl overflow-hidden relative">
                      {/* Image */}
                      <img
                        src={StoreBanner}
                        alt="Store Banner"
                        className="w-full h-full object-cover"
                      />

                      {/* Dark overlay for readability */}
                      <div className="absolute inset-0 bg-black/30" />

                      {/* Text */}
                      <div className="absolute bottom-3 left-4">
                        <span className="text-white/80 text-xs font-medium block">
                          {t(
                            translations,
                            language,
                            "storefront.mockup.collection",
                          ) || "Yangi Kolleksiya"}
                        </span>

                        <span className="text-white font-bold text-lg">
                          {t(
                            translations,
                            language,
                            "storefront.mockup.season",
                          ) || "Kuz-Qish 2026"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Products */}
                  <div className="px-4 pb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-sm font-semibold text-slate-900">
                        {t(
                          translations,
                          language,
                          "storefront.mockup.popular",
                        ) || "Ommabop Tovarlar"}
                      </h2>

                      <span className="text-xs text-blue-600 font-medium">
                        {t(translations, language, "storefront.viewAll") ||
                          "Barchasi"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {products.map((product) => (
                        <div
                          key={product.id}
                          className="bg-white p-2 rounded-xl shadow-sm border border-slate-100 group"
                        >
                          <div className="aspect-square bg-slate-100 rounded-lg mb-3 overflow-hidden relative">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />

                            {/* Heart */}
                            <button
                              type="button"
                              className="absolute top-2 right-2 h-7 w-7 bg-white/90 hover:bg-white text-slate-900 rounded-full flex items-center justify-center shadow-sm transition-colors"
                            >
                              <Heart className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="px-1">
                            <h3 className="text-xs font-medium text-slate-700 line-clamp-2 h-8 mb-1">
                              {product.name}
                            </h3>

                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs font-bold text-slate-900">
                                {product.price}
                              </span>

                              {/* Cart icon */}
                              <button
                                type="button"
                                className="h-8 w-8 min-w-[32px] min-h-[32px] flex-shrink-0 bg-slate-900 hover:bg-blue-600 text-white rounded-full flex items-center justify-center transition-colors shadow-sm"
                              >
                                <ShoppingCart className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* iPhone Home Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-slate-900 rounded-full z-30" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes bluePulse {
          0% { color:#1d4ed8 }
          50% { color:#60a5fa }
          100% { color:#1d4ed8 }
        }

        .animate-bluePulse{
          animation: bluePulse 3s ease-in-out infinite;
        }

        .no-scrollbar::-webkit-scrollbar {
          display:none;
        }

        .no-scrollbar{
          -ms-overflow-style:none;
          scrollbar-width:none;
        }
      `}</style>
    </section>
  );
}
