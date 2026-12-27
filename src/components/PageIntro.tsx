interface PageIntroProps {
  kicker: string;
  title: string;
  description: string;
  surface?: 'base' | 'alt';
}

export function PageIntro({ kicker, title, description, surface = 'base' }: PageIntroProps) {
  const surfaceClass = surface === 'base' ? 'section-base' : 'section-alt';
  return (
    <section className={`${surfaceClass} studio-glow py-16 sm:py-20 lg:py-24`}>
      <div className="section-shell">
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
          <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
          <span>{kicker}</span>
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(1.85rem,4.5vw,3.4rem)] font-bold uppercase leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]">
          {title}
        </h1>
        <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#D6D8DC] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
