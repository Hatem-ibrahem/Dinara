import { Translations } from '../data/translations';

interface AboutSectionProps {
  t: Translations;
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section
      className="bg-surface-container-lowest border-b border-outline-variant"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text & Points */}
        <div className="lg:col-span-6 flex flex-col items-start gap-5">
          <span className="text-label-lg text-secondary">
            {t.aboutSection.label}
          </span>
          <h2
            className="text-headline-lg text-primary-container"
            style={{ textWrap: 'balance' }}
          >
            {t.aboutSection.headline}
          </h2>
          <p className="text-body-lg text-on-surface-variant">
            {t.aboutSection.description}
          </p>

          {/* 3 Horizontal Strength Points */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-4">
            {t.aboutSection.points.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2.5 bg-surface border border-outline-variant rounded-lg px-3.5 py-3"
              >
                <span
                  className="material-symbols-outlined text-secondary text-xl shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="text-label-md text-primary-container">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Geometric Visual Composition */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            {/* Top Large Card: Education */}
            <div className="col-span-12 bg-surface border border-outline-variant rounded-xl p-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-2xl"
                    aria-hidden="true"
                  >
                    menu_book
                  </span>
                </div>
                <div>
                  <h3 className="text-headline-sm text-primary-container">
                    {t.aboutSection.cards.educationTitle}
                  </h3>
                  <p className="text-body-sm text-on-surface-variant">
                    {t.aboutSection.cards.educationSub}
                  </p>
                </div>
              </div>
              <span
                className="material-symbols-outlined text-secondary text-2xl shrink-0"
                aria-hidden="true"
              >
                verified
              </span>
            </div>

            {/* Bottom Right Card: Programming */}
            <div className="col-span-12 sm:col-span-6 bg-primary-container text-on-primary rounded-xl p-6 flex flex-col justify-between gap-6">
              <div className="w-11 h-11 rounded-lg bg-secondary text-on-secondary flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-2xl"
                  aria-hidden="true"
                >
                  terminal
                </span>
              </div>
              <div>
                <h3 className="text-headline-sm text-on-primary mb-1">
                  {t.aboutSection.cards.programmingTitle}
                </h3>
                <p className="text-body-sm text-inverse-on-surface">
                  {t.aboutSection.cards.programmingSub}
                </p>
              </div>
            </div>

            {/* Bottom Left Card: Infrastructure */}
            <div className="col-span-12 sm:col-span-6 bg-surface border border-outline-variant rounded-xl p-6 flex flex-col justify-between gap-6">
              <div className="w-11 h-11 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-2xl"
                  aria-hidden="true"
                >
                  dns
                </span>
              </div>
              <div>
                <h3 className="text-headline-sm text-primary-container mb-1">
                  {t.aboutSection.cards.infrastructureTitle}
                </h3>
                <p className="text-body-sm text-on-surface-variant">
                  {t.aboutSection.cards.infrastructureSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
