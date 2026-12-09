import { Translations } from '../data/translations';

interface VisionSectionProps {
  t: Translations;
}

export function VisionSection({ t }: VisionSectionProps) {
  const pillarIcons = ['auto_stories', 'memory', 'work_outline'];

  return (
    <section className="bg-primary-container text-on-primary" id="vision">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6 mb-14">
          <span className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-fixed border border-secondary-fixed/30 rounded-full px-4 py-1.5 text-label-md">
            {t.visionSection.badge}
          </span>
          <h2
            className="text-headline-lg text-on-primary leading-relaxed"
            style={{ textWrap: 'balance' }}
          >
            &ldquo;{t.visionSection.quote}&rdquo;
          </h2>
        </div>

        {/* 3 Vision Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.visionSection.pillars.map((pillar, idx) => {
            const iconName = pillarIcons[idx] || 'auto_stories';
            return (
              <div
                key={pillar.title}
                className="bg-primary/60 border border-outline/40 rounded-xl p-6 flex flex-col items-center text-center gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary text-on-secondary flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-2xl"
                    aria-hidden="true"
                  >
                    {iconName}
                  </span>
                </div>
                <h3 className="text-headline-sm text-on-primary">
                  {pillar.title}
                </h3>
                <p className="text-body-sm text-inverse-on-surface">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
