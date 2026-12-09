import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServiceModal } from './components/ServiceModal';
import { ServicesSection } from './components/ServicesSection';
import { VisionSection } from './components/VisionSection';
import { ServiceId } from './data/dinaraData';
import { Language, TRANSLATIONS } from './data/translations';

interface ServiceItemModel {
  id: ServiceId;
  title: string;
  description: string;
  audience: string;
  deliverables: string[];
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('dinara_lang');
      if (stored === 'en' || stored === 'ar') {
        return stored;
      }
    }
    return 'ar';
  });

  const [inspectedService, setInspectedService] =
    useState<ServiceItemModel | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceId | ''>('');

  useEffect(() => {
    try {
      localStorage.setItem('dinara_lang', lang);
    } catch {
      // Ignore localStorage write failures
    }
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  const t = TRANSLATIONS[lang];

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleRequestService = (serviceId: ServiceId) => {
    setSelectedService(serviceId);
    setInspectedService(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-surface text-on-surface"
    >
      <Navbar lang={lang} onToggleLang={handleToggleLang} t={t} />
      <main className="flex-1">
        <HeroSection
          lang={lang}
          t={t}
          onSelectService={(id) => setSelectedService(id)}
        />
        <AboutSection t={t} />
        <ServicesSection
          lang={lang}
          t={t}
          onInspectService={setInspectedService}
        />
        <VisionSection t={t} />
        <ContactSection
          lang={lang}
          t={t}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer lang={lang} t={t} />
      <ServiceModal
        lang={lang}
        t={t}
        service={inspectedService}
        onClose={() => setInspectedService(null)}
        onRequestService={handleRequestService}
      />
    </div>
  );
}
