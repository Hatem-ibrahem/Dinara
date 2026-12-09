import { useState } from 'react';
import { Language, Translations } from '../data/translations';
import { DinaraLogo } from './DinaraLogo';

interface FooterProps {
  lang: Language;
  t: Translations;
}

export function Footer({ lang, t }: FooterProps) {
  const [sharedNotice, setSharedNotice] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Dinara | دينارا للخدمات التعليمية والحلول التقنية',
          url: shareUrl,
        });
        return;
      } catch {
        // Ignore user cancel
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setSharedNotice(true);
      window.setTimeout(() => setSharedNotice(false), 2000);
    } catch {
      // Ignore
    }
  };

  const navLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.vision, href: '#vision' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer className="bg-primary-container text-on-primary border-t border-primary-container">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 py-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Brand & Bio */}
          <div
            className={`flex flex-col gap-3 max-w-md ${
              lang === 'ar' ? 'text-right' : 'text-left'
            }`}
          >
            <div className="flex items-center gap-3">
              <DinaraLogo inverted sizeClass="h-8 w-auto" />
              <span className="text-headline-sm text-on-primary font-bold">
                Dinara
              </span>
            </div>
            <p className="text-body-sm text-inverse-on-surface">
              {t.footer.bio}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className="text-inverse-on-surface text-body-sm hover:text-secondary-fixed transition-colors duration-200 whitespace-nowrap"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-3 relative">
            <button
              type="button"
              onClick={handleShare}
              aria-label={lang === 'ar' ? 'مشاركة رابط الموقع' : 'Share site URL'}
              className="w-10 h-10 rounded-lg bg-primary/60 border border-outline/40 text-secondary-fixed hover:bg-secondary hover:text-on-secondary flex items-center justify-center transition-colors duration-200 cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true"
              >
                {sharedNotice ? 'check' : 'share'}
              </span>
            </button>
            <a
              aria-label={lang === 'ar' ? 'العودة للأعلى' : 'Back to top'}
              className="w-10 h-10 rounded-lg bg-primary/60 border border-outline/40 text-secondary-fixed hover:bg-secondary hover:text-on-secondary flex items-center justify-center transition-colors duration-200"
              href="#"
            >
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true"
              >
                language
              </span>
            </a>
            <a
              aria-label={lang === 'ar' ? 'البريد الإلكتروني' : 'Email Us'}
              className="w-10 h-10 rounded-lg bg-primary/60 border border-outline/40 text-secondary-fixed hover:bg-secondary hover:text-on-secondary flex items-center justify-center transition-colors duration-200"
              href="mailto:info@dinara.edu"
            >
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true"
              >
                mail
              </span>
            </a>
            {sharedNotice && (
              <span className="text-label-sm text-secondary-fixed whitespace-nowrap">
                {t.footer.copiedNotice}
              </span>
            )}
          </div>
        </div>

        {/* Copyright Line */}
        <div className="pt-6 border-t border-outline/30 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-body-sm text-inverse-on-surface">
            {t.footer.copyright}
          </p>
          <p className="text-body-sm text-inverse-on-surface">
            {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
