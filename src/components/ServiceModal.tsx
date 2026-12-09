import { useEffect } from 'react';
import { ServiceId } from '../data/dinaraData';
import { Language, Translations } from '../data/translations';

interface ServiceItemModel {
  id: ServiceId;
  title: string;
  description: string;
  audience: string;
  deliverables: string[];
}

interface ServiceModalProps {
  lang: Language;
  t: Translations;
  service: ServiceItemModel | null;
  onClose: () => void;
  onRequestService: (serviceId: ServiceId) => void;
}

export function ServiceModal({
  lang,
  t,
  service,
  onClose,
  onRequestService,
}: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  const serviceIcons: Record<ServiceId, string> = {
    training: 'school',
    software: 'developer_mode',
    networks: 'router',
    content: 'movie_edit',
  };

  const iconName = serviceIcons[service.id] || 'school';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-xl bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 shadow-lg flex flex-col gap-6 ${
          lang === 'ar' ? 'text-right' : 'text-left'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-2xl"
                aria-hidden="true"
              >
                {iconName}
              </span>
            </div>
            <div>
              <h3
                id="service-modal-title"
                className="text-headline-md text-primary-container"
              >
                {service.title}
              </h3>
              <p className="text-body-sm text-on-surface-variant">
                {t.servicesSection.modalAudience}: {service.audience}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق نافذة الخدمة' : 'Close service modal'}
            className="w-10 h-10 rounded-lg border border-outline-variant text-on-surface-variant hover:text-primary-container hover:border-secondary flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <p className="text-body-md text-on-surface-variant leading-relaxed">
          {service.description}
        </p>

        <div className="bg-surface border border-outline-variant rounded-xl p-5 flex flex-col gap-3">
          <h4 className="text-label-lg text-primary-container">
            {t.servicesSection.modalDeliverables}
          </h4>
          <ul className="flex flex-col gap-2.5">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-body-sm text-on-surface"
              >
                <span
                  className="material-symbols-outlined text-secondary text-lg shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg border border-outline-variant text-on-surface-variant hover:text-primary-container hover:border-secondary text-label-lg transition-colors whitespace-nowrap shrink-0"
          >
            {t.servicesSection.modalClose}
          </button>
          <button
            type="button"
            onClick={() => onRequestService(service.id)}
            className="px-6 py-2.5 rounded-lg bg-primary-container text-on-primary hover:bg-secondary text-label-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>{t.servicesSection.modalRequest}</span>
            <span
              className="material-symbols-outlined text-lg"
              aria-hidden="true"
            >
              {lang === 'ar' ? 'arrow_back' : 'arrow_forward'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
