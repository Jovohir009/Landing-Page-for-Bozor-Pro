import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const productLinks = [
    { label: t.nav.features, id: 'features' },
    { label: t.nav.pricing, id: 'pricing' },
    { label: t.nav.howItWorks, id: 'how-it-works' }
  ];

  const supportLinks = [
    { label: t.nav.faq, id: 'faq' },
    { label: t.nav.contact, id: 'contact' }
  ];

  return (
    <footer
      data-testid="footer"
      className="bg-slate-950 py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-block"
            >
              <span className="font-['Manrope'] font-bold text-2xl text-white">
                Bozor<span className="text-slate-500">Pro</span>
              </span>
            </a>
            <p className="mt-4 font-['Inter'] text-slate-400 max-w-md">
              {t.footer.description}
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-['Manrope'] font-semibold text-white mb-4">
              {t.footer.links.product}
            </h4>
            <ul className="space-y-3">
              {productLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    data-testid={`footer-link-${link.id}`}
                    className="font-['Inter'] text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-['Manrope'] font-semibold text-white mb-4">
              {t.footer.links.support}
            </h4>
            <ul className="space-y-3">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    data-testid={`footer-support-${link.id}`}
                    className="font-['Inter'] text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <p
            data-testid="footer-copyright"
            className="font-['Inter'] text-sm text-slate-500 text-center"
          >
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
