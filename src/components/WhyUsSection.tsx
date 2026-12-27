import { SITE_CONFIG } from '../config/siteConfig';

interface WhyUsSectionProps {
  surface?: 'base' | 'alt';
}

export function WhyUsSection({ surface = 'base' }: WhyUsSectionProps) {
  const surfaceClass = surface === 'base' ? 'section-base' : 'section-alt';
  const cardBg = surface === 'base' ? 'bg-[#17191E]' : 'bg-[#1C1F25]';

  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className={`${surfaceClass} py-16 sm:py-20 lg:py-24`}
    >
      <div className="section-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
              <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
              <span>Why Auto Alchemy</span>
            </p>
            <h2
              id="why-us-heading"
              className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.45rem)] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Built Around Paint Condition, Not Scripts
            </h2>
            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
              Dark, curved, and high-value finishes expose every shortcut. We prioritize calm
              inspection, thorough surface prep, and realistic expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SITE_CONFIG.whyUs.map((item) => (
              <div
                key={item.index}
                className={`border border-[#B4B7BE]/22 ${cardBg} p-6`}
              >
                <p className="flex items-center gap-2 text-xs font-semibold text-[#B4B7BE] tabular-nums">
                  <span className="inline-block h-1.5 w-1.5 bg-[#C1121F]" aria-hidden="true" />
                  <span>{item.index}</span>
                </p>
                <h3 className="mt-3 font-display text-sm font-bold uppercase leading-snug text-[#FFFFFF] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#D6D8DC]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
