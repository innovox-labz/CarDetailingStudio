import { useState } from 'react';

interface LayerSpec {
  id: 'coating' | 'film' | 'paint';
  index: string;
  label: string;
  shortRole: string;
  description: string;
  protectsAgainst: string;
  upkeepNote: string;
  bandHeight: string;
}

const LAYERS: LayerSpec[] = [
  {
    id: 'coating',
    index: '03',
    label: 'Hydrophobic Top Coating',
    shortRole: 'Top Layer · Optional Ceramic or Graphene',
    description:
      'Optional liquid layer cured directly over paint protection film or bare corrected clear coat. Tightens water beading, adds slickness, and keeps road film easier to rinse away.',
    protectsAgainst: 'UV exposure, grime bonding, bug residue, and light water spotting',
    upkeepNote: 'pH-neutral hand wash and soft microfiber drying',
    bandHeight: 'min-h-[48px] sm:h-12',
  },
  {
    id: 'film',
    index: '02',
    label: 'Paint Protection Film (PPF)',
    shortRole: 'Middle Layer · Clear Polyurethane Shield',
    description:
      'Thick, optically clear elastomeric film applied over high-impact panels or full body surfaces to absorb stone strikes, grit, and abrasion before they ever contact factory paint.',
    protectsAgainst: 'Stone chips, gravel rash, road debris, and light scuffs',
    upkeepNote: 'Keep high-pressure spray nozzles back from film edges',
    bandHeight: 'min-h-[58px] sm:h-16',
  },
  {
    id: 'paint',
    index: '01',
    label: 'Factory Paint & Clear Coat',
    shortRole: 'Base Layer · Preserved Original Finish',
    description:
      'Your vehicle’s base primer, color coat, and factory clear coat. Prepared through safe washing, decontamination, and polishing before any film or coating is laid down.',
    protectsAgainst: 'Preserved underneath instead of absorbing direct road wear',
    upkeepNote: 'Protected from daily wash marring and chip damage when shielded',
    bandHeight: 'min-h-[66px] sm:h-20',
  },
];

interface PpfLayersSectionProps {
  surface?: 'base' | 'alt';
}

export function PpfLayersSection({ surface = 'base' }: PpfLayersSectionProps) {
  const [activeId, setActiveId] = useState<LayerSpec['id']>('film');
  const activeLayer = LAYERS.find((layer) => layer.id === activeId) ?? LAYERS[1];

  const surfaceClass = surface === 'base' ? 'section-base' : 'section-alt';
  const cardBg = surface === 'base' ? 'bg-[#17191E]' : 'bg-[#1C1F25]';
  const itemBg = surface === 'base' ? 'bg-[#111317]' : 'bg-[#15171B]';

  return (
    <section
      id="ppf-layers"
      aria-labelledby="ppf-layers-heading"
      className={`${surfaceClass} py-16 sm:py-20 lg:py-24`}
    >
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-5 border-b border-[#B4B7BE]/25 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
              <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
              <span>Protection Anatomy</span>
            </p>
            <h2
              id="ppf-layers-heading"
              className="mt-4 font-display text-[clamp(1.6rem,3.4vw,2.65rem)] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Paint, Film &amp; Coating Layers
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
            Select any layer in the flat panel cross-section to see what sits above factory paint
            and how each barrier works.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div
              role="group"
              aria-label="PPF layer cross-section selector"
              className={`space-y-4 border border-[#B4B7BE]/22 ${cardBg} p-4 sm:p-8`}
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[#B4B7BE]">
                <span>Outside · Road &amp; Weather</span>
                <span className="tabular-nums">Cross-section</span>
              </div>

              <div
                className="flex justify-around border-b border-dashed border-[#B4B7BE]/30 pb-3"
                aria-hidden="true"
              >
                {[0, 1, 2, 3].map((tick) => (
                  <div key={tick} className="flex flex-col items-center gap-1">
                    <span className="h-4 w-px bg-[#B4B7BE]/50" />
                    <span className="-mt-2 h-1.5 w-1.5 rotate-45 border-r border-b border-[#B4B7BE]/70" />
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-1">
                {LAYERS.map((layer) => {
                  const selected = layer.id === activeId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveId(layer.id)}
                      onMouseEnter={() => setActiveId(layer.id)}
                      aria-pressed={selected}
                      className={`gloss-card group flex w-full flex-col justify-center border px-4 py-3 text-left text-[#FFFFFF] transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-6 ${
                        layer.bandHeight
                      } ${
                        selected
                          ? 'border-[#C1121F] bg-[#22262E]'
                          : `border-[#6B7078] ${itemBg} hover:border-[#FFFFFF]`
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-block h-2 w-2 shrink-0 ${
                            selected ? 'bg-[#C1121F]' : 'bg-[#B4B7BE] group-hover:bg-[#FFFFFF]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-display text-xs font-semibold uppercase tracking-[0.03em] text-[#FFFFFF] sm:text-sm">
                          {layer.label}
                        </span>
                      </div>
                      <span className="mt-1 pl-5 text-xs text-[#B4B7BE] sm:mt-0 sm:pl-0 tabular-nums shrink-0">
                        Layer {layer.index}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#B4B7BE]/20 pt-3 text-xs text-[#B4B7BE]">
                <span>Inside · Vehicle Body Panel</span>
                <span>Not to scale</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5" aria-live="polite">
            <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#B4B7BE] tabular-nums">
              <span className="inline-block h-1.5 w-1.5 bg-[#C1121F]" aria-hidden="true" />
              <span>Layer {activeLayer.index}</span>
              <span aria-hidden="true">·</span>
              <span>{activeLayer.shortRole}</span>
            </p>

            <h3 className="mt-4 font-display text-xl font-bold uppercase leading-tight text-[#FFFFFF] sm:text-2xl">
              {activeLayer.label}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
              {activeLayer.description}
            </p>

            <dl className="mt-7 divide-y divide-[#B4B7BE]/20 border-t border-b border-[#B4B7BE]/20 text-sm">
              <div className="py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B4B7BE]">
                  Primary Role
                </dt>
                <dd className="mt-1 text-[#FFFFFF]">{activeLayer.protectsAgainst}</dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B4B7BE]">
                  Upkeep Guidance
                </dt>
                <dd className="mt-1 text-[#FFFFFF]">{activeLayer.upkeepNote}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
