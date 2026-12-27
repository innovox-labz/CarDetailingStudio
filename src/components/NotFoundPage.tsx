import { ArrowLeft, CalendarCheck } from 'lucide-react';

interface NotFoundPageProps {
  onBackHome: () => void;
  onOpenBooking: () => void;
}

export function NotFoundPage({ onBackHome, onOpenBooking }: NotFoundPageProps) {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="section-base studio-glow flex min-h-[70vh] items-center py-20 sm:py-24"
    >
      <div className="section-shell w-full">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#B4B7BE] tabular-nums">
          <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
          <span>Error 404</span>
        </p>
        <h1
          id="not-found-heading"
          className="mt-4 max-w-3xl font-display text-[clamp(2rem,5.2vw,3.75rem)] font-bold uppercase leading-[1.04] tracking-[-0.02em] text-[#FFFFFF]"
        >
          This Bay Is Empty
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-[#D6D8DC]">
          The page you tried to reach does not exist or may have moved. Head back to the studio
          overview or jump straight to booking an inspection.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#C1121F] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#9E0E19]"
          >
            <ArrowLeft className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
            <span>Return Home</span>
          </button>
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#6B7078] bg-[#1C1E23] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#FFFFFF]"
          >
            <CalendarCheck className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
            <span>Book a Service</span>
          </button>
        </div>
      </div>
    </section>
  );
}
