import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface PrivacyPageProps {
  onBackHome: () => void;
}

export function PrivacyPage({ onBackHome }: PrivacyPageProps) {
  return (
    <section
      aria-labelledby="privacy-heading"
      className="section-base studio-glow min-h-[70vh] py-16 sm:py-20 lg:py-24"
    >
      <div className="section-shell">
        <div className="max-w-3xl">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#E5E7EB] transition-colors hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <h1
            id="privacy-heading"
            className="mt-6 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold uppercase leading-[1.04] tracking-[-0.02em] text-[#FFFFFF]"
          >
            Privacy Notice
          </h1>
          <p className="mt-3 text-xs text-[#B4B7BE]">{SITE_CONFIG.contact.privacyUpdatedDate}</p>

          <div className="mt-12 space-y-10 border-t border-[#B4B7BE]/25 pt-10 text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
            <div>
              <h2 className="font-display text-lg font-bold uppercase text-[#FFFFFF]">
                1. Zero Backend Data Collection
              </h2>
              <p className="mt-2.5">
                {SITE_CONFIG.brand.name} runs as a static website. There is no server database, no
                user account system, no contact form submission endpoint, and no background storage
                of personal data.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold uppercase text-[#FFFFFF]">
                2. No Cookies or Trackers
              </h2>
              <p className="mt-2.5">
                We do not load third-party analytics scripts, advertising pixels, embedded social
                trackers, or external font CDNs. Fonts are self-hosted directly with the site
                bundle.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold uppercase text-[#FFFFFF]">
                3. Booking Form &amp; WhatsApp Handoff
              </h2>
              <p className="mt-2.5">
                When you fill out the booking form (name, car model, service, preferred date, and
                optional notes), validation runs strictly inside your browser. Clicking to prepare a
                booking creates a standard URL-encoded WhatsApp link (
                <code className="text-[#FFFFFF]">wa.me</code>). No message is transmitted until you
                choose to open WhatsApp and send it yourself. WhatsApp is operated by Meta and
                governed by its own privacy policy.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold uppercase text-[#FFFFFF]">
                4. External Links
              </h2>
              <p className="mt-2.5">
                External links such as the studio map link and WhatsApp open in a separate tab with{' '}
                <code className="text-[#FFFFFF]">rel=&quot;noopener noreferrer&quot;</code> to
                prevent the destination page from accessing this window context or referrer path.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold uppercase text-[#FFFFFF]">
                5. Studio Contact for Privacy Questions
              </h2>
              <p className="mt-2.5">
                For questions about data you choose to share directly over phone or WhatsApp,
                contact the studio using the placeholder details configured in{' '}
                <code className="text-[#FFFFFF]">src/config/siteConfig.ts</code>:{' '}
                {SITE_CONFIG.contact.emailDisplay} or {SITE_CONFIG.contact.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
