import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { Button } from '../ui/Button';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: t.nav.howItWorks, id: 'how-it-works' },
    { label: t.nav.features, id: 'features' },
    { label: t.nav.pricing, id: 'pricing' },
    { label: t.nav.faq, id: 'faq' },
    { label: t.nav.contact, id: 'contact' }
  ];

  return (
    <header
      data-testid="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            data-testid="logo"
            className="flex items-center gap-2"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="font-['Manrope'] font-bold text-xl md:text-2xl text-slate-900">
              Bozor<span className="text-slate-500">Pro</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                data-testid={`nav-${link.id}`}
                onClick={() => scrollToSection(link.id)}
                className="group relative font-['Inter'] text-sm text-slate-500 hover:text-slate-800 transition-colors duration-550 py-1"
              >
                {link.label}
                
                {/* Centered animated underline */}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-slate-900 transition-all duration-300 ease-out -translate-x-1/2 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <button
              data-testid="language-switcher"
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors duration-200"
            >
              <span className={language === 'uz' ? 'text-slate-900' : 'text-slate-400'}>UZ</span>
              <span className="text-slate-300">/</span>
              <span className={language === 'ru' ? 'text-slate-900' : 'text-slate-400'}>RU</span>
            </button>

            {/* CTA Button */}
            <Button
              data-testid="header-cta"
              asChild
              className="hidden sm:inline-flex bg-slate-900 hover:bg-slate-800 text-white font-['Inter'] font-medium px-5 py-2 rounded-md transition-all duration-200"
            >
              <a href="https://app.domain.com/register" target="_blank" rel="noopener noreferrer">
                {t.nav.register}
              </a>
            </Button>

            {/* Mobile Menu Button */}
            <button
              data-testid="mobile-menu-button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          data-testid="mobile-menu"
          className="lg:hidden bg-white border-t border-slate-100 shadow-lg"
        >
          <nav className="flex flex-col py-4 px-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                data-testid={`mobile-nav-${link.id}`}
                onClick={() => scrollToSection(link.id)}
                className="py-3 px-4 text-left font-['Inter'] text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-md transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
            <a
              href="https://app.domain.com/register"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="mobile-cta"
              className="mt-4 py-3 px-4 text-center font-['Inter'] font-medium bg-slate-900 text-white rounded-md"
            >
              {t.nav.register}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
