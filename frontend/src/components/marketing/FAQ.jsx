import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const { language } = useLanguage();
  const content = translations[language].faq;
  const questions = content.questions;
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            data-testid="faq-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl text-slate-900 tracking-tight"
          >
            {content.title}
          </h2>
        </div>

        <div className="space-y-4">
          {questions.map((item, idx) => (
            <div
              key={idx}
              data-testid={`faq-item-${idx + 1}`}
              className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => toggleItem(idx)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-['Manrope'] font-medium text-slate-900">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-5">
                  <p className="font-['Inter'] text-slate-600 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
