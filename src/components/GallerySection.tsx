import { useMemo, useState } from 'react';
import { ArrowRight, Expand } from 'lucide-react';
import { SITE_CONFIG, type ServiceId } from '../config/siteConfig';
import { SafeImage } from './SafeImage';
import { LightboxModal } from './LightboxModal';
import { ROUTE_PATHS } from '../utils/navigation';

type FilterValue = 'all' | ServiceId;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Work' },
  { value: 'ppf', label: 'PPF' },
  { value: 'ceramic', label: 'Ceramic' },
  { value: 'graphene', label: 'Graphene' },
];

interface GallerySectionProps {
  mode?: 'full' | 'preview';
  surface?: 'base' | 'alt';
  onViewAllGallery?: () => void;
}

function getTileLayout(index: number, total: number): { span: string; aspect: string } {
  if (total === 2) {
    return {
      span: index === 0 ? 'lg:col-span-7' : 'lg:col-span-5',
      aspect: 'aspect-[4/3] lg:aspect-[16/11]',
    };
  }
  if (total === 3) {
    if (index === 0) return { span: 'lg:col-span-12', aspect: 'aspect-[16/9]' };
    return { span: 'lg:col-span-6', aspect: 'aspect-[4/3]' };
  }
  const patterns: { span: string; aspect: string }[] = [
    { span: 'lg:col-span-8', aspect: 'aspect-[16/10]' },
    { span: 'lg:col-span-4', aspect: 'aspect-[4/3] lg:aspect-auto lg:min-h-[320px]' },
    { span: 'lg:col-span-5', aspect: 'aspect-[4/3] lg:aspect-[5/4]' },
    { span: 'lg:col-span-7', aspect: 'aspect-[4/3] lg:aspect-[16/10]' },
    { span: 'lg:col-span-6', aspect: 'aspect-[4/3]' },
    { span: 'lg:col-span-6', aspect: 'aspect-[4/3]' },
  ];
  return patterns[index % patterns.length];
}

export function GallerySection({
  mode = 'full',
  surface = 'alt',
  onViewAllGallery,
}: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const surfaceClass = surface === 'base' ? 'section-base' : 'section-alt';
  const cardBg = surface === 'base' ? 'bg-[#17191E]' : 'bg-[#1C1F25]';

  const filteredItems = useMemo(() => {
    const base =
      activeFilter === 'all'
        ? SITE_CONFIG.gallery
        : SITE_CONFIG.gallery.filter((item) => item.service === activeFilter);
    return mode === 'preview' ? base.slice(0, 4) : base;
  }, [activeFilter, mode]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className={`${surfaceClass} studio-glow py-16 sm:py-20 lg:py-24`}
    >
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-5 border-b border-[#B4B7BE]/25 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
              <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
              <span>Studio Gallery</span>
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 font-display text-[clamp(1.6rem,3.4vw,2.65rem)] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
            >
              {mode === 'preview' ? 'Selected Frames' : 'Filter by Service'}
            </h2>
          </div>

          {mode === 'preview' && onViewAllGallery ? (
            <a
              href={ROUTE_PATHS.gallery}
              onClick={(e) => {
                e.preventDefault();
                onViewAllGallery();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#E5E7EB]/60 px-1 py-1 text-sm font-medium text-[#E5E7EB] transition-colors hover:border-[#C1121F] hover:text-[#FFFFFF] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
            </a>
          ) : (
            <div
              role="group"
              aria-label="Filter gallery by detailing service"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTERS.map((filter) => {
                const selected = activeFilter === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setActiveFilter(filter.value);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[44px] border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'border-[#C1121F] bg-[#C1121F] text-[#FFFFFF]'
                        : `border-[#6B7078] ${cardBg} text-[#FFFFFF] hover:border-[#FFFFFF]`
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <p className="mt-5 text-xs text-[#B4B7BE] tabular-nums">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'frame' : 'frames'} ·
          Labelled illustrative placeholders until client vehicle photography is supplied.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {filteredItems.map((item, idx) => {
            const layout = getTileLayout(idx, filteredItems.length);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open full view of ${item.title}`}
                className={`group flex flex-col border border-[#B4B7BE]/22 ${cardBg} text-left text-[#FFFFFF] transition-colors hover:border-[#FFFFFF]/65 ${layout.span}`}
              >
                <div className={`relative w-full flex-1 overflow-hidden bg-[#0E0F12] ${layout.aspect}`}>
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F12]/80 via-transparent to-transparent"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center border border-[#6B7078] bg-[#0E0F12] text-[#FFFFFF] transition-colors group-hover:border-[#C1121F] group-hover:bg-[#C1121F] sm:right-4 sm:bottom-4">
                    <Expand className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                  </span>
                </div>

                <div className="border-t border-[#B4B7BE]/20 p-5">
                  <p className="flex items-center gap-2 text-xs text-[#B4B7BE]">
                    <span className="inline-block h-1.5 w-1.5 bg-[#C1121F]" aria-hidden="true" />
                    <span className="font-semibold text-[#FFFFFF]">{item.serviceLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.vehicleNote}</span>
                  </p>
                  <h3 className="mt-2 font-display text-sm font-bold uppercase leading-snug text-[#FFFFFF] sm:text-base">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {lightboxIndex !== null && (
        <LightboxModal
          items={filteredItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
        />
      )}
    </section>
  );
}
