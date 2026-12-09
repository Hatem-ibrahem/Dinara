import { useState } from 'react';
import { ServiceId } from '../data/dinaraData';
import { Language, Translations } from '../data/translations';

interface HeroSectionProps {
  lang: Language;
  t: Translations;
  onSelectService?: (serviceId: ServiceId) => void;
}

export function HeroSection({ lang, t, onSelectService }: HeroSectionProps) {
  const [activeStepId, setActiveStepId] = useState<string>('step-4');

  const stepServiceIds: ServiceId[] = [
    'training',
    'software',
    'networks',
    'training',
  ];

  const handleStepClick = (index: number) => {
    const stepId = `step-${index + 1}`;
    setActiveStepId(stepId);
    const linkedService = stepServiceIds[index];
    if (linkedService && onSelectService) {
      onSelectService(linkedService);
    }
  };

  return (
    <section className="bg-surface-container-lowest border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full px-4 py-1.5 text-label-md">
            <span
              className="w-2 h-2 rounded-full bg-secondary"
              aria-hidden="true"
            />
            {t.hero.badge}
          </span>
          <h1
            className="text-headline-xl text-primary-container leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {t.hero.headline}
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-xl">
            {t.hero.description}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              className="bg-primary-container text-on-primary hover:bg-primary transition-all duration-200 active:scale-95 rounded-lg px-6 py-3 text-label-lg shadow-sm inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              href="#services"
            >
              <span>{t.hero.servicesBtn}</span>
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true"
              >
                {lang === 'ar' ? 'arrow_back' : 'arrow_forward'}
              </span>
            </a>
            <a
              className="bg-surface-container-lowest text-secondary border border-secondary hover:bg-surface transition-all duration-200 active:scale-95 rounded-lg px-6 py-3 text-label-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              href="#contact"
            >
              {t.hero.contactBtn}
            </a>
          </div>
        </div>

        {/* Structured Visual UI Card */}
        <div className="lg:col-span-6">
          <div className="bg-surface border border-outline-variant rounded-xl p-6 shadow-sm">
            {/* Card Header */}
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-outline-variant">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    route
                  </span>
                </div>
                <div>
                  <h2 className="text-headline-sm text-primary-container">
                    {t.hero.cardTitle}
                  </h2>
                  <p className="text-body-sm text-on-surface-variant">
                    {t.hero.cardSubtitle}
                  </p>
                </div>
              </div>
              <span className="bg-secondary/10 text-secondary rounded-full px-3 py-1 text-label-sm whitespace-nowrap shrink-0">
                {t.hero.badgeComplete}
              </span>
            </div>

            {/* Growth Path Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.hero.steps.map((step, idx) => {
                const stepId = `step-${idx + 1}`;
                const isActive = activeStepId === stepId;
                const icons = ['school', 'code', 'lan', 'rocket_launch'];
                const stepIcon = icons[idx] || 'check_circle';

                return (
                  <button
                    key={stepId}
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    className={`rounded-lg p-4 flex flex-col gap-2 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                      lang === 'ar' ? 'text-right' : 'text-left'
                    } ${
                      isActive
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container-lowest border border-outline-variant hover:border-secondary'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          isActive
                            ? 'bg-secondary text-on-secondary'
                            : 'bg-secondary/10 text-secondary'
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-xl"
                          aria-hidden="true"
                        >
                          {stepIcon}
                        </span>
                      </span>
                      <span
                        className={`text-label-sm tabular-nums ${
                          isActive
                            ? 'text-secondary-fixed'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3
                      className={`text-label-lg ${
                        isActive ? 'text-on-primary' : 'text-primary-container'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-body-sm ${
                        isActive
                          ? 'text-inverse-on-surface'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
