import { SITE_CONFIG, type ProcessStep } from '../config/siteConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';

function TimelineItem({
  step,
  delayMs,
  nodeBg,
}: {
  step: ProcessStep;
  delayMs: number;
  nodeBg: string;
}) {
  const { ref, isVisible } = useScrollReveal<HTMLLIElement>();

  return (
    <li
      ref={ref}
      style={{ transitionDelay: isVisible ? `${delayMs}ms` : '0ms' }}
      className={`timeline-reveal relative pl-10 pb-10 last:pb-0 sm:pl-14 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 flex h-5 w-5 items-center justify-center border ${nodeBg} transition-colors duration-300 ${
          isVisible ? 'border-[#C1121F]' : 'border-[#B4B7BE]/50'
        }`}
      >
        <span
          className={`h-2 w-2 transition-colors duration-300 ${
            isVisible ? 'bg-[#C1121F]' : 'bg-[#B4B7BE]/50'
          }`}
        />
      </span>

      <div className="grid grid-cols-1 gap-3 border-t border-[#B4B7BE]/22 pt-5 md:grid-cols-12 md:items-baseline">
        <div className="md:col-span-3">
          <span className="font-display text-2xl font-bold text-[#FFFFFF] tabular-nums sm:text-3xl">
            {step.number}
          </span>
          <p className="mt-1 text-xs text-[#B4B7BE]">{step.detail}</p>
        </div>

        <div className="md:col-span-9">
          <h3 className="font-display text-base font-bold uppercase leading-snug text-[#FFFFFF] sm:text-lg">
            {step.title}
          </h3>
          <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
            {step.description}
          </p>
        </div>
      </div>
    </li>
  );
}

interface ProcessSectionProps {
  surface?: 'base' | 'alt';
}

export function ProcessSection({ surface = 'base' }: ProcessSectionProps) {
  const surfaceClass = surface === 'base' ? 'section-base' : 'section-alt';
  const nodeBg = surface === 'base' ? 'bg-[#0E0F12]' : 'bg-[#15171B]';

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className={`${surfaceClass} py-16 sm:py-20 lg:py-24`}
    >
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-5 border-b border-[#B4B7BE]/25 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
              <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
              <span>Studio Process</span>
            </p>
            <h2
              id="process-heading"
              className="mt-4 font-display text-[clamp(1.6rem,3.4vw,2.65rem)] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
            >
              From Walkaround to Handover
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
            Four deliberate steps keep preparation, protection, and care straightforward.
          </p>
        </div>

        <ol className="relative mt-10 sm:mt-12 before:absolute before:top-3 before:bottom-3 before:left-[9px] before:w-px before:bg-[#B4B7BE]/30">
          {SITE_CONFIG.processSteps.map((step, index) => (
            <TimelineItem
              key={step.number}
              step={step}
              delayMs={index * 70}
              nodeBg={nodeBg}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
