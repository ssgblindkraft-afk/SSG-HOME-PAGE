import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ADDITIONAL_OFFERINGS,
  BLIND_COLLECTIONS,
  BRAND,
  BlindCollection,
  CollectionFilter,
  HONEYCOMB_COLLECTION,
} from '../data/catalog';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface CollectionsSectionProps {
  onSelectProduct: (product: BlindCollection) => void;
}

const FILTER_OPTIONS: { id: CollectionFilter; label: string }[] = [
  { id: 'all', label: 'All Collections' },
  { id: 'light-filtering', label: 'Light Filtering' },
  { id: 'blackout', label: 'Blackout & Privacy' },
  { id: 'automated', label: 'Smart Motorized' },
];

export function CollectionsSection({ onSelectProduct }: CollectionsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CollectionFilter>('all');

  const visibleCollections = BLIND_COLLECTIONS.filter((item) =>
    item.filters.includes(activeFilter)
  );
  const showHoneycomb = HONEYCOMB_COLLECTION.filters.includes(activeFilter);

  return (
    <section id="collections" className="bg-[#F7F8FA] border-b border-[#DCE0E7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#D4660C]">
              Window Blind Collections
            </p>
            <h2 className="font-display text-3xl sm:text-[42px] font-bold text-[#1E2430] leading-[1.12] tracking-[-0.015em] text-balance">
              Tailored shading systems for every room and light level.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter blind collections"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#ECEFF4] border border-[#DCE0E7] rounded-md self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B] ${
                    isActive
                      ? 'bg-[#EF7B1B] text-white shadow-sm'
                      : 'text-[#1E2430] hover:bg-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7">
          {visibleCollections.map((item, idx) => {
            const isTopRowWide = activeFilter === 'all' && idx < 2;
            const spanClass = isTopRowWide ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <Reveal key={item.id} delayMs={idx * 60} className={spanClass}>
                <article className="h-full group flex flex-col bg-white border border-[#DCE0E7] rounded-lg overflow-hidden transform-gpu transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-lg active:scale-[0.99]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#ECEFF4]">
                      {item.image && (
                        <SafeImage
                          src={item.image}
                          alt={item.imageAlt}
                          fallbackTitle={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                        />
                      )}
                    </div>
                  </button>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div className="space-y-2.5">
                      <p className="text-sm font-medium text-[#424B5C]">
                        {item.categoryLabel}
                      </p>
                      <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#1E2430] leading-tight">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item)}
                          className="text-left hover:text-[#D4660C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B] rounded-sm"
                        >
                          {item.name}
                        </button>
                      </h3>
                      <p className="text-[15px] leading-[1.65] text-[#424B5C]">
                        {item.shortDescription}
                      </p>
                      <p className="text-sm font-medium text-[#1E2430]/80 pt-0.5">
                        {item.catalogSeries.join(' · ')}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#ECEFF4] flex flex-wrap items-center justify-between gap-3">
                      <span className="text-sm text-[#424B5C]">{item.controlOptions}</span>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E2430] hover:text-[#EF7B1B] transition-colors whitespace-nowrap group/link"
                      >
                        <span>View Specs</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {showHoneycomb && (
          <Reveal className="mt-14 bg-white border border-[#DCE0E7] rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 bg-[#ECEFF4] border border-[#DCE0E7] p-6 sm:p-8 rounded-md transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between text-sm font-medium text-[#1E2430] mb-5">
                <span>Thermal Cross-Section</span>
                <span className="tabular-nums text-[#424B5C]">25mm Hex Cell</span>
              </div>
              <svg
                viewBox="0 0 360 190"
                role="img"
                aria-label="Diagram of Honeycomb cellular blind pockets trapping heat outdoors"
                className="w-full h-auto"
              >
                <rect x="0" y="0" width="360" height="190" fill="#FFFFFF" rx="4" />
                <line
                  x1="68"
                  y1="14"
                  x2="68"
                  y2="176"
                  stroke="#EF7B1B"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <text
                  x="34"
                  y="36"
                  textAnchor="middle"
                  fill="#1E2430"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Exterior
                </text>
                <text
                  x="34"
                  y="51"
                  textAnchor="middle"
                  fill="#424B5C"
                  fontSize="10.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Sun Heat
                </text>
                <path
                  d="M16 84 H54 M47 77 L55 84 L47 91"
                  stroke="#EF7B1B"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M16 116 H54 M47 109 L55 116 L47 123"
                  stroke="#EF7B1B"
                  strokeWidth="2"
                  fill="none"
                />

                {[28, 66, 104, 142].map((cy, index) => (
                  <g key={cy}>
                    <polygon
                      points={`110,${cy} 138,${cy - 18} 214,${cy - 18} 242,${cy} 214,${cy + 18} 138,${cy + 18}`}
                      fill={index % 2 === 0 ? '#ECEFF4' : '#F7F8FA'}
                      stroke="#1E2430"
                      strokeWidth="1.6"
                    />
                    <text
                      x="176"
                      y={cy + 4}
                      textAnchor="middle"
                      fill="#1E2430"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Still Air Barrier
                    </text>
                  </g>
                ))}

                <text
                  x="302"
                  y="36"
                  textAnchor="middle"
                  fill="#1E2430"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Cooler
                </text>
                <text
                  x="302"
                  y="51"
                  textAnchor="middle"
                  fill="#1E2430"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Interior
                </text>
                <line x1="270" y1="74" x2="334" y2="74" stroke="#DCE0E7" strokeWidth="1.5" />
                <text
                  x="302"
                  y="98"
                  textAnchor="middle"
                  fill="#424B5C"
                  fontSize="10.5"
                  fontWeight="500"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Reduced AC
                </text>
                <text
                  x="302"
                  y="113"
                  textAnchor="middle"
                  fill="#424B5C"
                  fontSize="10.5"
                  fontWeight="500"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  heat gain
                </text>
                <text
                  x="302"
                  y="138"
                  textAnchor="middle"
                  fill="#424B5C"
                  fontSize="10.5"
                  fontWeight="500"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Acoustic
                </text>
                <text
                  x="302"
                  y="153"
                  textAnchor="middle"
                  fill="#424B5C"
                  fontSize="10.5"
                  fontWeight="500"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  softening
                </text>
              </svg>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#D4660C]">
                  {HONEYCOMB_COLLECTION.categoryLabel}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2430] leading-tight">
                  {HONEYCOMB_COLLECTION.name}
                </h3>
              </div>
              <p className="text-base leading-[1.68] text-[#424B5C] max-w-[60ch]">
                {HONEYCOMB_COLLECTION.fullDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-[#ECEFF4]">
                {HONEYCOMB_COLLECTION.variants.map((variant) => (
                  <div key={variant.name} className="space-y-1.5">
                    <p className="text-[15px] font-bold text-[#1E2430]">{variant.name}</p>
                    <p className="text-sm text-[#424B5C] leading-relaxed">{variant.finish}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectProduct(HONEYCOMB_COLLECTION)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-[15px] font-semibold bg-[#1E2430] text-white hover:bg-[#EF7B1B] rounded-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>View Cellular Specifications</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        )}

        <Reveal className="mt-14 pt-12 border-t border-[#DCE0E7]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2430]">
              Specialized Blind Solutions
            </h3>
            <span className="text-sm text-[#424B5C]">
              Engineered exclusively for residential &amp; commercial windows
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADDITIONAL_OFFERINGS.map((offering) => (
              <div
                key={offering.name}
                className="bg-white border border-[#DCE0E7] rounded-lg p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <p className="text-sm font-semibold text-[#D4660C]">{offering.category}</p>
                  <h4 className="font-display text-[22px] font-bold text-[#1E2430] leading-snug">
                    {offering.name}
                  </h4>
                  <p className="text-[15px] leading-[1.65] text-[#424B5C]">
                    {offering.description}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#ECEFF4] text-sm">
                  <span className="font-semibold text-[#1E2430]">{offering.specHighlight}</span>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#D4660C] hover:text-[#1E2430] transition-colors whitespace-nowrap"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
