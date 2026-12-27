import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

interface BeforeAfterSliderProps {
  surface?: 'base' | 'alt';
}

export function BeforeAfterSlider({ surface = 'alt' }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const surfaceClass = surface === 'base' ? 'section-base' : 'section-alt';
  const frameBg = surface === 'base' ? 'bg-[#17191E]' : 'bg-[#1C1F25]';

  return (
    <section
      id="results"
      aria-labelledby="before-after-heading"
      className={`${surfaceClass} studio-glow py-16 sm:py-20 lg:py-24`}
    >
      <div className="section-shell">
        {/* Consistently left-aligned heading matching every other section */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#B4B7BE]/25 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
              <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
              <span>Inspection Centrepiece</span>
            </p>
            <h2
              id="before-after-heading"
              className="mt-4 font-display text-[clamp(1.6rem,3.4vw,2.65rem)] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Swirls vs. Corrected Finish
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
            Drag the silver bar—or use left and right arrow keys—to compare swirl marks against a
            mirror-corrected surface.
          </p>
        </div>

        <div className="mt-10 sm:mt-12">
          <div
            className={`relative aspect-[16/9] w-full overflow-hidden border border-[#6B7078] ${frameBg} select-none`}
          >
            {/* Base layer: AFTER image */}
            <SafeImage
              src={SITE_CONFIG.assets.afterImage}
              alt={SITE_CONFIG.assets.afterImageAlt}
              fallbackTitle="After · Corrected Finish"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Clipped top layer: BEFORE image (compositor-friendly clip-path) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <SafeImage
                src={SITE_CONFIG.assets.beforeImage}
                alt={SITE_CONFIG.assets.beforeImageAlt}
                fallbackTitle="Before · Swirl Marks"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Solid dark high-contrast labels */}
            <div className="pointer-events-none absolute bottom-3 left-3 border border-[#6B7078] bg-[#0E0F12] px-2.5 py-1 text-xs font-medium text-[#FFFFFF] sm:bottom-5 sm:left-5 sm:px-3 sm:py-1.5">
              Before · Swirls
            </div>
            <div className="pointer-events-none absolute bottom-3 right-3 border border-[#6B7078] bg-[#0E0F12] px-2.5 py-1 text-xs font-medium text-[#FFFFFF] sm:bottom-5 sm:right-5 sm:px-3 sm:py-1.5">
              After · Corrected
            </div>

            {/* Thin white vertical divider & solid handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 z-10 w-px bg-[#FFFFFF]"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFFFFF] bg-[#0E0F12] text-[#FFFFFF]">
                <MoveHorizontal className="h-5 w-5 text-[#FFFFFF]" aria-hidden="true" />
              </div>
              <span className="absolute top-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 bg-[#C1121F]" />
            </div>

            {/* Accessible native range input overlay (kept transparent) */}
            <label htmlFor="paint-compare-range" className="sr-only">
              Adjust comparison between before swirls and after corrected paint finish
            </label>
            <input
              id="paint-compare-range"
              type="range"
              min={0}
              max={100}
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={position}
              aria-valuetext={`${position}% showing before image`}
              className="compare-range absolute inset-0 z-20 h-full w-full border-0 bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C1121F] focus-visible:outline-offset-[-2px]"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#B4B7BE]/20 pt-4 text-xs text-[#B4B7BE] tabular-nums">
            <span>Illustrative studio comparison photos · Replace in siteConfig.ts</span>
            <span>{position}% Before / {100 - position}% After</span>
          </div>
        </div>
      </div>
    </section>
  );
}
