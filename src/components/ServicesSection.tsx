import { Language, Translations } from '../data/translations';

interface ServiceItemModel {
  id: 'training' | 'software' | 'networks' | 'content';
  title: string;
  description: string;
  audience: string;
  deliverables: string[];
}

interface ServicesSectionProps {
  lang: Language;
  t: Translations;
  onInspectService: (service: ServiceItemModel) => void;
}

export function ServicesSection({
  lang,
  t,
  onInspectService,
}: ServicesSectionProps) {
  const serviceIcons = ['school', 'developer_mode', 'router', 'movie_edit'];

  return (
    <section className="bg-surface border-b border-outline-variant" id="services">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20">
        {/* Centered Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-label-lg text-secondary block mb-2">
            {t.servicesSection.label}
          </span>
          <h2
            className="text-headline-lg text-primary-container mb-3"
            style={{ textWrap: 'balance' }}
          >
            {t.servicesSection.headline}
          </h2>
          <p className="text-body-md text-on-surface-variant">
            {t.servicesSection.description}
          </p>
        </div>

        {/* 4-Column Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.servicesSection.services.map((service, index) => {
            const iconName = serviceIcons[index] || 'school';
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onInspectService(service)}
                className={`bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between gap-5 hover:border-secondary transition-colors duration-200 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                  lang === 'ar' ? 'text-right' : 'text-left'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-on-secondary transition-colors duration-200">
                    <span
                      className="material-symbols-outlined text-2xl"
                      aria-hidden="true"
                    >
                      {iconName}
                    </span>
                  </div>
                  <h3 className="text-headline-sm text-primary-container">
                    {service.title}
                  </h3>
                  <p className="text-body-sm text-on-surface-variant leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-label-md text-secondary transition-transform duration-200 ${
                    lang === 'ar'
                      ? 'group-hover:translate-x-[-2px]'
                      : 'group-hover:translate-x-[2px]'
                  }`}
                >
                  <span>{t.servicesSection.detailsBtn}</span>
                  <span
                    className="material-symbols-outlined text-base"
                    aria-hidden="true"
                  >
                    {lang === 'ar' ? 'arrow_back' : 'arrow_forward'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
