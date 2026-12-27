import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildGeneralWhatsAppUrl } from '../utils/validation';

interface ContactSectionProps {
  compact?: boolean;
  surface?: 'base' | 'alt';
  onOpenContactPage?: () => void;
}

export function ContactSection({
  compact = false,
  surface = 'alt',
  onOpenContactPage,
}: ContactSectionProps) {
  const { contact } = SITE_CONFIG;
  const whatsappUrl = buildGeneralWhatsAppUrl();
  const surfaceClass = surface === 'base' ? 'section-base' : 'section-alt';
  const cardBg = surface === 'base' ? 'bg-[#17191E]' : 'bg-[#1C1F25]';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`${surfaceClass} py-16 sm:py-20 lg:py-24 scroll-mt-16`}
    >
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-5 border-b border-[#B4B7BE]/25 pb-8 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
              <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
              <span>Studio Contact</span>
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-[clamp(1.6rem,3.4vw,2.65rem)] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Visit, Call, or Message
            </h2>
          </div>
          {compact && onOpenContactPage ? (
            <button
              type="button"
              onClick={onOpenContactPage}
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#E5E7EB]/60 px-1 py-1 text-sm font-medium text-[#E5E7EB] transition-colors hover:border-[#C1121F] hover:text-[#FFFFFF] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Full Contact Details</span>
              <ArrowUpRight className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
            </button>
          ) : (
            <p className="max-w-md text-xs leading-relaxed text-[#B4B7BE] sm:text-sm">
              Bracketed contact items are editable placeholders maintained in{' '}
              <code className="text-[#FFFFFF]">src/config/siteConfig.ts</code>.
            </p>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Address & Map Link */}
          <div className={`flex flex-col justify-between border border-[#B4B7BE]/22 ${cardBg} p-6`}>
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#FFFFFF]">
                <MapPin className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
                <span>Studio Address</span>
              </div>
              <address className="mt-4 not-italic text-sm leading-relaxed text-[#D6D8DC]">
                <p>{contact.addressLine1}</p>
                <p>{contact.addressLine2}</p>
                <p>{contact.country}</p>
              </address>
            </div>
            <a
              href={contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#E5E7EB] underline decoration-[#E5E7EB]/60 underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:decoration-[#C1121F]"
            >
              <span>Open Map Link</span>
              <ArrowUpRight className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
            </a>
          </div>

          {/* Hours */}
          <div className={`flex flex-col justify-between border border-[#B4B7BE]/22 ${cardBg} p-6`}>
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#FFFFFF]">
                <Clock className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
                <span>Opening Hours</span>
              </div>
              <dl className="mt-4 space-y-2.5 text-sm">
                {contact.hours.map((entry) => (
                  <div key={entry.days} className="flex flex-col gap-0.5">
                    <dt className="font-medium text-[#FFFFFF]">{entry.days}</dt>
                    <dd className="text-[#B4B7BE] tabular-nums">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Call */}
          <div className={`flex flex-col justify-between border border-[#B4B7BE]/22 ${cardBg} p-6`}>
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#FFFFFF]">
                <Phone className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
                <span>Call Studio</span>
              </div>
              <p className="mt-4 text-sm text-[#D6D8DC] tabular-nums">{contact.phoneDisplay}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#B4B7BE]">
                Speak directly about panel coverage or inspection scheduling.
              </p>
            </div>
            <a
              href={contact.phoneHref}
              className="mt-7 inline-flex min-h-[44px] items-center justify-center border border-[#6B7078] bg-[#1C1E23] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#C1121F] hover:bg-[#C1121F] hover:text-[#FFFFFF]"
            >
              Call Now
            </a>
          </div>

          {/* WhatsApp */}
          <div className={`flex flex-col justify-between border border-[#B4B7BE]/22 ${cardBg} p-6`}>
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#FFFFFF]">
                <MessageCircle className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
                <span>WhatsApp</span>
              </div>
              <p className="mt-4 text-sm text-[#D6D8DC] tabular-nums">{contact.whatsappDisplay}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#B4B7BE]">
                Fastest way to share car photos and preferred dates.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[44px] items-center justify-center gap-1.5 bg-[#C1121F] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#9E0E19]"
            >
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
