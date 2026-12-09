import { useState } from 'react';
import { Language, Translations } from '../data/translations';
import { DinaraLogo } from './DinaraLogo';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  t: Translations;
}

export function Navbar({ lang, onToggleLang, t }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.vision, href: '#vision' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <header className="top-0 sticky z-50 bg-surface-container-lowest border-b border-outline-variant shadow-sm">
      <nav
        aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main Navigation'}
        className="flex justify-between items-center w-full max-w-7xl mx-auto px-6 sm:px-8 py-4 gap-8"
      >
        {/* Brand logo + name */}
        <a
          className="flex items-center gap-3 shrink-0 whitespace-nowrap group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary rounded-lg"
          href="#"
        >
          <DinaraLogo sizeClass="h-9 w-auto" />
          <span className="text-headline-sm text-primary-container font-bold tracking-tight">
            Dinara
          </span>
        </a>

        {/* Center: Navigation links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="text-on-surface-variant text-label-lg hover:text-secondary transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary rounded"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Leftmost / Rightmost controls: Language Switcher + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="px-3.5 py-2 text-label-md rounded-lg border border-outline-variant bg-surface text-primary-container hover:border-secondary hover:text-secondary transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-secondary"
          >
            {t.nav.langToggle}
          </button>

          <a
            className="bg-primary-container text-on-primary hover:bg-primary transition-all duration-200 active:scale-95 rounded-lg px-5 py-2.5 text-label-lg shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            href="#contact"
          >
            {t.nav.startNow}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? lang === 'ar'
                  ? 'إغلاق القائمة'
                  : 'Close Menu'
                : lang === 'ar'
                ? 'فتح القائمة'
                : 'Open Menu'
            }
            className="md:hidden w-11 h-11 rounded-lg border border-outline-variant bg-surface text-primary-container flex items-center justify-center hover:border-secondary transition-colors focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant bg-surface-container-lowest px-6 py-4">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-2.5 px-3 rounded-lg text-label-lg text-on-surface-variant hover:bg-surface hover:text-secondary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
