import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../lib/translations";
import { Button } from "../ui/Button";
import {
  Send,
  Check,
  Infinity as InfinityIcon,
  Globe,
  Ban,
  ArrowRightLeft,
  LineChart,
  Headset,
  Network,
} from "lucide-react";

// Dictionary mapping for cleaner, dynamic icon assignment
const FEATURE_ICONS = {
  users: { Icon: InfinityIcon, color: "text-purple-500", stroke: 2 },
  transactions: { Icon: ArrowRightLeft, color: "text-emerald-500", stroke: 2 },
  website: { Icon: Globe, color: "text-blue-500", stroke: 2 },
  analytics: { Icon: LineChart, color: "text-indigo-500", stroke: 2 },
  telegram: { Icon: Send, color: "text-sky-500", stroke: 2 },
  support: { Icon: Headset, color: "text-amber-500", stroke: 2 },
  ads: { Icon: Ban, color: "text-rose-500", stroke: 2 },
  integrations: { Icon: Network, color: "text-teal-500", stroke: 2 },
  default: { Icon: Check, color: "text-[#0A0F2A]", stroke: 2.5 },
};

const Pricing = () => {
  const { language } = useLanguage();
  const content = translations[language].pricing;
  const [isYearly, setIsYearly] = useState(false);

  const freeFeatures = content.free.features;
  const premiumFeatures = content.premium.features;

  const useColumns = premiumFeatures.length >= 6;

  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="py-12 md:py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-14">
          <div className="max-w-md">
            <h2
              data-testid="pricing-title"
              className="font-['Sora',_'Manrope',_sans-serif] font-bold text-4xl md:text-5xl text-[#0A0F2A] tracking-tight leading-tight"
            >
              {content.title}
            </h2>
            <p className="mt-4 text-[15px] text-slate-500 leading-relaxed">
              {content.subtitle}
            </p>
          </div>

          <div className="flex items-center self-start md:self-auto bg-slate-100 rounded-full p-1 gap-1 mt-4 md:mt-6">
            <button
              data-testid="billing-toggle-monthly"
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                !isYearly
                  ? "bg-[#0A0F2A] text-white shadow-md"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {content.monthly}
            </button>
            <button
              data-testid="billing-toggle-yearly"
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                isYearly
                  ? "bg-[#0A0F2A] text-white shadow-md"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {content.yearly}
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-stretch gap-6">
          {/* ── TRIAL / FREE PLAN ── */}
          <div
            data-testid="free-plan-card"
            className="flex-1 bg-slate-50 rounded-2xl p-10 flex flex-col h-full"
            style={{ border: "1px solid rgba(10,15,42,0.08)" }}
          >
            <div className="mb-5">
              <h3 className="font-['Sora',_'Manrope',_sans-serif] font-semibold text-lg text-slate-800">
                {content.free.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {content.free.description}
              </p>
            </div>

            <div
              className="mb-7 pb-7"
              style={{ borderBottom: "1px solid rgba(10,15,42,0.08)" }}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-['Sora',_'Manrope',_sans-serif] font-bold text-5xl text-slate-800">
                  {content.free.price}
                </span>
                <span
                  className="w-px h-6"
                  style={{ background: "rgba(10,15,42,0.12)" }}
                  aria-hidden
                />
                <span className="text-sm text-slate-500 font-medium">
                  {content.free.period}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                {content.free.note}
              </p>
            </div>

            <ul className="space-y-3.5 mb-8 flex-1">
              {freeFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check
                    className="w-[15px] h-[15px] mt-[2px] flex-shrink-0 text-slate-500"
                    strokeWidth={2.5}
                  />
                  <span className="text-sm text-slate-500">{feature.text}</span>
                </li>
              ))}
            </ul>

            <Button
              data-testid="free-plan-cta"
              asChild
              variant="outline"
              className="w-full text-slate-700 bg-white hover:bg-slate-100 font-medium py-6 rounded-full text-sm transition-all duration-200 mt-auto shadow-sm"
              style={{ border: "1px solid rgba(10,15,42,0.12)" }}
            >
              <a
                href="https://app.domain.com/register"
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.free.cta}
              </a>
            </Button>
          </div>

          {/* ── PREMIUM PLAN ── */}
          <div
            data-testid="premium-plan-card"
            className="flex-1 relative rounded-2xl p-10 flex flex-col h-full"
            style={{
              background:
                "linear-gradient(140deg, #F2FDFF 0%, #EAF2FF 45%, #F3EEFF 100%)",
              boxShadow: "0 20px 40px -10px rgba(123,184,255,0.15)",
              border: "1px solid rgba(10,15,42,0.08)",
            }}
          >
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                width: "200px",
                height: "200px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(123,184,255,0.2) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <div
              aria-hidden
              style={{
                position: "absolute",
                bottom: "-20px",
                left: "-20px",
                width: "180px",
                height: "180px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(184,169,255,0.2) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <div className="absolute top-4 left-8 z-10">
              <span
                className="inline-flex items-center gap-1.5 text-white text-xs font-semibold px-3 py-1 rounded-full tracking-wide uppercase shadow-sm"
                style={{
                  background: "linear-gradient(135deg, #7BB8FF, #B8A9FF)",
                }}
              >
                {content.premium.popular}
              </span>
            </div>

            <div className="mb-5 pt-8 relative z-10">
              <h3 className="font-['Sora',_'Manrope',_sans-serif] font-semibold text-lg text-[#0A0F2A]">
                {content.premium.name}
              </h3>
              <p className="mt-1 text-sm text-[#0A0F2A]/70">
                {content.premium.description}
              </p>
            </div>

            {/* Price dynamic setup */}
            <div
              className="flex items-baseline gap-3 mb-7 pb-7 relative z-10"
              style={{ borderBottom: "1px solid rgba(10,15,42,0.08)" }}
            >
              <span className="font-['Sora',_'Manrope',_sans-serif] font-bold text-5xl md:text-6xl text-[#0A0F2A]">
                {isYearly ? content.premium.yearlyPrice : content.premium.price}
              </span>
              <span
                className="w-px h-6"
                style={{ background: "rgba(10,15,42,0.12)" }}
                aria-hidden
              />
              <span className="text-sm text-[#0A0F2A]/70 font-medium">
                {isYearly
                  ? content.premium.yearlyPeriod
                  : content.premium.period}
              </span>
            </div>

            <div
              className={`mb-8 flex-1 relative z-10 ${
                useColumns
                  ? "grid grid-cols-2 gap-x-4 gap-y-3.5"
                  : "space-y-3.5"
              }`}
            >
              {premiumFeatures.map((feature, idx) => {
                // Look up the icon configuration by its unique ID
                const { Icon, color, stroke } =
                  FEATURE_ICONS[feature.id] || FEATURE_ICONS.default;

                return (
                  <div key={idx} className="flex items-start gap-3">
                    <Icon
                      className={`w-[15px] h-[15px] mt-[2px] flex-shrink-0 ${color}`}
                      strokeWidth={stroke}
                    />
                    <span className="text-sm text-[#0A0F2A] font-[450]">
                      {feature.text}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              data-testid="premium-plan-cta"
              onClick={() =>
                window.open(
                  "https://app.domain.com/register",
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              className="w-full text-white font-semibold py-[14px] rounded-full text-sm relative z-10 transition-all duration-200 mt-auto"
              style={{
                backgroundColor: "#0A0F2A",
                boxShadow: "0 4px 14px rgba(10,15,42,0.2)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(10,15,42,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 14px rgba(10,15,42,0.2)";
              }}
            >
              {content.premium.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
