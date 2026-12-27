import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface FaqSectionProps {
  surface?: 'base' | 'alt';
}

export function FaqSection({ surface = 'alt' }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(SITE_CONFIG.faqs[0]?.id ?? null);
  const surfaceClass = surface === 'base' ? 'section-base' : 'section-alt';

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={`${surfaceClass} py-16 sm:py-20 lg:py-24`}
    >
      <div className="section-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
              <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
              <span>FAQ</span>
            </p>
            <h2
              id="faq-heading"
              className="mt-4 font-display text-[clamp(1.6rem,3vw,2.35rem)] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Common Questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
              Clear answers on PPF, ceramic, graphene, maintenance, and client-side WhatsApp
              booking.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#B4B7BE]/25 border-t border-b border-[#B4B7BE]/25">
            {SITE_CONFIG.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const triggerId = `faq-trigger-${faq.id}`;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-6 py-4 text-left text-base font-semibold text-[#FFFFFF] transition-colors hover:text-[#FFFFFF]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#FFFFFF]' : 'text-[#E5E7EB]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!isOpen}
                    className="pb-5 pr-6 text-sm leading-relaxed text-[#D6D8DC] sm:text-base"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
