import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';

const FAQ = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2
            data-testid="faq-title"
            className="font-['Manrope'] font-bold text-3xl md:text-4xl text-slate-900 tracking-tight"
          >
            {t.faq.title}
          </h2>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {t.faq.questions.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              data-testid={`faq-item-${index + 1}`}
              className="bg-slate-50 border border-slate-200 rounded-xl px-6 data-[state=open]:shadow-sm transition-all duration-200"
            >
              <AccordionTrigger className="font-['Manrope'] font-medium text-left text-slate-900 hover:no-underline py-5">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="font-['Inter'] text-slate-600 pb-5 leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
