import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SafeImage } from './SafeImage';
import { ROUTE_PATHS } from '../utils/navigation';

interface HeroProps {
  onBookClick: () => void;
  onServicesClick: () => void;
}

export function Hero({ onBookClick, onServicesClick }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-end overflow-hidden border-b border-[#B4B7BE]/25 bg-[#0E0F12]"
    >
      {/* Full-screen dramatic automotive photograph */}
      <div className="absolute inset-0">
        <SafeImage
          src={SITE_CONFIG.assets.heroImage}
          alt={SITE_CONFIG.assets.heroImageAlt}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          fallbackTitle={SITE_CONFIG.brand.name}
          className="h-full w-full object-cover object-center"
        />
        {/* Strengthened dark gradient overlays so text remains high-contrast over the photo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E0F12] via-[#0E0F12]/78 to-[#0E0F12]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E0F12]/92 via-[#0E0F12]/55 to-[#0E0F12]/25"
        />
        {/* Slow restrained light sweep (hidden under prefers-reduced-motion) */}
        <div aria-hidden="true" className="hero-sweep" />
      </div>

      {/* Hero Copy */}
      <div className="section-shell relative z-10 w-full pb-12 pt-28 sm:pb-16 lg:pb-20">
        <div className="max-w-3xl hero-enter">
          <p className="mb-5 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
            <span className="inline-block h-px w-8 bg-[#C1121F]" aria-hidden="true" />
            <span>{SITE_CONFIG.brand.tagline}</span>
            <span className="text-[#B4B7BE]" aria-hidden="true">
              ·
            </span>
            <span>{SITE_CONFIG.brand.cityRegionLabel}</span>
          </p>

          <h1
            id="hero-heading"
            className="font-display text-[clamp(2rem,5.2vw,4.25rem)] font-bold uppercase leading-[1.04] tracking-[-0.025em] text-[#FFFFFF]"
          >
            {SITE_CONFIG.brand.heroHeadline}
          </h1>

          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#D6D8DC] sm:text-lg">
            {SITE_CONFIG.brand.heroSubhead}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <a
              href={ROUTE_PATHS.book}
              onClick={(e) => {
                e.preventDefault();
                onBookClick();
              }}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#C1121F] px-8 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#9E0E19] whitespace-nowrap shrink-0"
            >
              <span>Book a Service</span>
              <ArrowRight className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
            </a>

            <a
              href={ROUTE_PATHS.services}
              onClick={(e) => {
                e.preventDefault();
                onServicesClick();
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border-b border-[#E5E7EB]/60 px-1 py-2 text-sm font-medium text-[#E5E7EB] transition-colors hover:border-[#C1121F] hover:text-[#FFFFFF] whitespace-nowrap shrink-0 sm:justify-start"
            >
              <span>Explore Services</span>
            </a>
          </div>
        </div>

        {/* Thin silver divider with three studio disciplines */}
        <div className="mt-14 grid grid-cols-1 gap-5 border-t border-[#B4B7BE]/30 pt-6 text-sm sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#FFFFFF]">
              01 · PPF
            </p>
            <p className="mt-1.5 text-[#D6D8DC]">Impact shielding against chips and road grit.</p>
          </div>
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#FFFFFF]">
              02 · Ceramic
            </p>
            <p className="mt-1.5 text-[#D6D8DC]">Hydrophobic gloss and simpler hand washing.</p>
          </div>
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#FFFFFF]">
              03 · Graphene
            </p>
            <p className="mt-1.5 text-[#D6D8DC]">Deep dark sheen and slick surface drying.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
