import { ArrowRight, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SafeImage } from './SafeImage';
import { ROUTE_PATHS } from '../utils/navigation';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceName: string) => void;
  mode?: 'full' | 'preview';
  surface?: 'base' | 'alt';
  onViewAllServices?: () => void;
}

export function ServicesSection({
  onSelectServiceForBooking,
  mode = 'full',
  surface = 'alt',
  onViewAllServices,
}: ServicesSectionProps) {
  const surfaceClass = surface === 'base' ? 'section-base' : 'section-alt';
  const cardBg = surface === 'base' ? 'bg-[#17191E]' : 'bg-[#1C1F25]';
  const insetBg = surface === 'base' ? 'bg-[#0E0F12]' : 'bg-[#15171B]';

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className={`${surfaceClass} carbon-surface py-16 sm:py-20 lg:py-24`}
    >
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-5 border-b border-[#B4B7BE]/25 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
              <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
              <span>Core Treatments</span>
            </p>
            <h2
              id="services-heading"
              className="mt-4 font-display text-[clamp(1.6rem,3.4vw,2.65rem)] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
            >
              PPF, Ceramic &amp; Graphene
            </h2>
          </div>
          {mode === 'preview' && onViewAllServices ? (
            <a
              href={ROUTE_PATHS.services}
              onClick={(e) => {
                e.preventDefault();
                onViewAllServices();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#E5E7EB]/60 px-1 py-1 text-sm font-medium text-[#E5E7EB] transition-colors hover:border-[#C1121F] hover:text-[#FFFFFF] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Full Comparison &amp; Layers</span>
              <ArrowRight className="h-4 w-4 text-[#E5E7EB]" aria-hidden="true" />
            </a>
          ) : (
            <p className="max-w-md text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
              Scope and quotes are confirmed directly after inspecting your paint condition and
              panel coverage.
            </p>
          )}
        </div>

        {/* Service Cards with subtle gloss reflection on hover / focus / tap */}
        {mode === 'preview' ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-3">
            {SITE_CONFIG.services.map((service) => (
              <article
                key={service.id}
                className={`gloss-card group flex flex-col border border-[#B4B7BE]/22 ${cardBg} transition-colors hover:border-[#FFFFFF]/60`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0E0F12]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="flex items-center gap-2 text-xs text-[#B4B7BE] tabular-nums">
                      <span className="inline-block h-1.5 w-1.5 bg-[#C1121F]" aria-hidden="true" />
                      <span>{service.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.shortName}</span>
                    </p>
                    <h3 className="mt-3 font-display text-base font-bold uppercase leading-snug text-[#FFFFFF] sm:text-lg">
                      {service.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#D6D8DC]">
                      {service.purpose}.
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#B4B7BE]/20 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForBooking(service.name)}
                      className={`inline-flex min-h-[44px] w-full items-center justify-between border border-[#6B7078] ${insetBg} px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#C1121F] hover:bg-[#C1121F] hover:text-[#FFFFFF]`}
                    >
                      <span>Inquire · {service.shortName}</span>
                      <ArrowRight className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-12">
            {SITE_CONFIG.services.map((service, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={service.id}
                  className={`gloss-card group grid grid-cols-1 items-stretch border border-[#B4B7BE]/22 ${cardBg} lg:grid-cols-12`}
                >
                  <div
                    className={`relative aspect-[4/3] lg:aspect-auto lg:col-span-6 overflow-hidden bg-[#0E0F12] ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
                      reverse ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <p className="flex items-center gap-2.5 text-xs text-[#B4B7BE] tabular-nums">
                        <span className="inline-block h-1.5 w-1.5 bg-[#C1121F]" aria-hidden="true" />
                        <span>{service.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.headline}</span>
                      </p>

                      <h3 className="mt-3 font-display text-xl font-bold uppercase leading-tight text-[#FFFFFF] sm:text-2xl">
                        {service.name}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-[#D6D8DC] sm:text-base">
                        {service.summary}
                      </p>

                      <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#B4B7BE]/20 pt-5 sm:grid-cols-2">
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B4B7BE]">
                            Purpose
                          </dt>
                          <dd className="mt-1 text-sm text-[#FFFFFF]">{service.purpose}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B4B7BE]">
                            Upkeep
                          </dt>
                          <dd className="mt-1 text-sm text-[#FFFFFF]">{service.upkeep}</dd>
                        </div>
                      </dl>

                      <ul className="mt-5 space-y-2 border-t border-[#B4B7BE]/20 pt-5 text-sm text-[#D6D8DC]">
                        {service.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C1121F]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#B4B7BE]/20 pt-5">
                      <span className="text-xs text-[#B4B7BE]">
                        Illustrative studio photo · Quote on inspection
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectServiceForBooking(service.name)}
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#C1121F] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#9E0E19] whitespace-nowrap shrink-0"
                      >
                        <span>Book {service.shortName}</span>
                        <ArrowRight className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Comparison Table: Purpose, Protection, Upkeep */}
        <div id="comparison" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#B4B7BE]">
                <span className="inline-block h-px w-6 bg-[#C1121F]" aria-hidden="true" />
                <span>Side-by-Side Comparison</span>
              </p>
              <h3 className="mt-3 font-display text-xl font-bold uppercase text-[#FFFFFF] sm:text-2xl">
                Purpose, Protection &amp; Upkeep
              </h3>
            </div>
            <p className="text-xs text-[#B4B7BE] sm:text-sm">
              Scroll sideways on smaller screens to compare every column.
            </p>
          </div>

          <div className={`mt-6 overflow-x-auto border border-[#6B7078] ${cardBg}`}>
            <table className="w-full min-w-[680px] border-collapse text-left">
              <caption className="sr-only">
                Comparison of purpose, protection, finish, and upkeep across PPF, Ceramic Coating,
                and Graphene Coating
              </caption>
              <thead>
                <tr className={`border-b border-[#B4B7BE]/25 ${insetBg}`}>
                  <th
                    scope="col"
                    className="w-[22%] px-5 py-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#B4B7BE]"
                  >
                    Factor
                  </th>
                  <th
                    scope="col"
                    className="w-[26%] px-5 py-4 font-display text-xs font-bold uppercase tracking-[0.04em] text-[#FFFFFF] sm:text-sm"
                  >
                    PPF
                  </th>
                  <th
                    scope="col"
                    className="w-[26%] px-5 py-4 font-display text-xs font-bold uppercase tracking-[0.04em] text-[#FFFFFF] sm:text-sm"
                  >
                    Ceramic Coating
                  </th>
                  <th
                    scope="col"
                    className="w-[26%] px-5 py-4 font-display text-xs font-bold uppercase tracking-[0.04em] text-[#FFFFFF] sm:text-sm"
                  >
                    Graphene Coating
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B4B7BE]/20 text-sm">
                {SITE_CONFIG.comparisonRows.map((row) => (
                  <tr key={row.criterion} className="align-top">
                    <th scope="row" className={`px-5 py-4 font-semibold text-[#FFFFFF] ${cardBg}`}>
                      {row.criterion}
                    </th>
                    <td className="px-5 py-4 text-[#D6D8DC]">
                      {'ppfStrong' in row && row.ppfStrong ? (
                        <span className="inline-flex items-start gap-2 text-[#FFFFFF]">
                          <ShieldCheck
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#E5E7EB]"
                            aria-hidden="true"
                          />
                          <span>{row.ppf}</span>
                        </span>
                      ) : (
                        row.ppf
                      )}
                    </td>
                    <td className="px-5 py-4 text-[#D6D8DC]">{row.ceramic}</td>
                    <td className="px-5 py-4 text-[#D6D8DC]">{row.graphene}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
