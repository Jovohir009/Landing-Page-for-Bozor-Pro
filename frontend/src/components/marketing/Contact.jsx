import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../lib/translations';
import { Button } from '../ui/Button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner';
import { Send, MessageCircle, Phone, Mail } from 'lucide-react';

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast.success(t.contact.form.success);
    setFormData({ name: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      label: t.contact.info.telegram,
      value: '@Bhdrv_j',
      href: 'https://t.me/Bhdrv_j',
      icon: <MessageCircle className="w-5 h-5" />
    },
    {
      label: t.contact.info.whatsapp,
      value: '+998 90 009 38 31',
      href: 'https://wa.me/998900093831',
      icon: <Phone className="w-5 h-5" />
    },
    {
      label: t.contact.info.email,
      value: 'jbahodirov157@gmail.com',
      href: 'mailto:jbahodirov157@gmail.com',
      icon: <Mail className="w-5 h-5" />
    }
  ];

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="py-20 md:py-32 bg-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side - Info */}
          <div>
            <h2
              data-testid="contact-title"
              className="font-['Manrope'] font-bold text-3xl md:text-4xl text-white tracking-tight"
            >
              {t.contact.title}
            </h2>
            <p className="mt-4 font-['Inter'] text-lg text-slate-300">
              {t.contact.subtitle}
            </p>

            {/* Contact Info Cards */}
            <div className="mt-10 space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`contact-${info.label.toLowerCase()}`}
                  className="flex items-center gap-4 p-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-xl transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-slate-700 flex items-center justify-center text-slate-300 group-hover:bg-slate-600 transition-colors">
                    {info.icon}
                  </div>
                  <div>
                    <p className="font-['Inter'] text-sm text-slate-400">{info.label}</p>
                    <p className="font-['Manrope'] font-medium text-white">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-['Inter'] text-sm text-slate-300 mb-2 block">
                  {t.contact.form.name}
                </label>
                <Input
                  data-testid="contact-name-input"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="h-12 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-slate-500 focus:ring-slate-500"
                />
              </div>

              {/* PHONE INPUT (REPLACED EMAIL) */}
              <div>
                <label className="font-['Inter'] text-sm text-slate-300 mb-2 block">
                  {t.contact.form.phone}
                </label>
                <Input
                  data-testid="contact-phone-input"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="h-12 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-slate-500 focus:ring-slate-500"
                />
              </div>

              <div>
                <label className="font-['Inter'] text-sm text-slate-300 mb-2 block">
                  {t.contact.form.message}
                </label>
                <Textarea
                  data-testid="contact-message-input"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={4}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-slate-500 focus:ring-slate-500 resize-none"
                />
              </div>

              <Button
                data-testid="contact-submit-button"
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white hover:bg-slate-100 text-slate-900 font-['Inter'] font-medium py-6 rounded-md transition-all duration-200"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                    {language === 'uz' ? 'Yuborilmoqda...' : 'Отправка...'}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    {t.contact.form.submit}
                    <Send className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
