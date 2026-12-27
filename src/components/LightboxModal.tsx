import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({ items, activeIndex, onClose, onNavigate }: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const current = items[activeIndex];

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0F12]/95 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex w-full max-w-5xl flex-col border border-[#6B7078] bg-[#17191E]">
        <div className="flex items-center justify-between gap-4 border-b border-[#B4B7BE]/25 bg-[#0E0F12] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h3
              id="lightbox-title"
              className="truncate font-display text-sm font-bold uppercase text-[#FFFFFF] sm:text-base"
            >
              {current.title}
            </h3>
            <p className="truncate text-xs text-[#B4B7BE]">
              {current.serviceLabel} · {current.vehicleNote}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-[#6B7078] bg-[#0E0F12] text-[#FFFFFF] transition-colors hover:border-[#C1121F] hover:bg-[#C1121F]"
          >
            <X className="h-5 w-5 text-[#FFFFFF]" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-[16/10] w-full bg-[#0E0F12]">
          <SafeImage
            src={current.image}
            alt={current.imageAlt}
            loading="eager"
            fallbackTitle={current.title}
            className="h-full w-full object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#6B7078] bg-[#0E0F12] text-[#FFFFFF] transition-colors hover:border-[#C1121F] hover:bg-[#C1121F]"
              >
                <ChevronLeft className="h-5 w-5 text-[#FFFFFF]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#6B7078] bg-[#0E0F12] text-[#FFFFFF] transition-colors hover:border-[#C1121F] hover:bg-[#C1121F]"
              >
                <ChevronRight className="h-5 w-5 text-[#FFFFFF]" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#B4B7BE]/25 bg-[#0E0F12] px-4 py-3 text-sm text-[#D6D8DC] sm:px-6">
          <p className="max-w-2xl">{current.caption}</p>
          <span className="shrink-0 text-xs text-[#B4B7BE] tabular-nums">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
