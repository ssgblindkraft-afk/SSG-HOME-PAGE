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
    <section id="collections" className="bg-white border-b border-[#E5E4E0]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-[13px] font-medium text-[#D9680E]">
              Window Blind Collections
            </p>
            <h2 className="font-display text-3xl sm:text-[42px] font-semibold text-[#1F2124] leading-[1.1] text-balance">
              Tailored shading systems for every room and light level.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter blind collections"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F6F6F4] border border-[#E5E4E0] rounded-sm self-start lg:self-auto"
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
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B] ${
                    isActive
                      ? 'bg-[#EF7B1B] text-white shadow-xs'
                      : 'text-[#55575A] hover:text-[#1F2124]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {visibleCollections.map((item, idx) => {
            const isTopRowWide = activeFilter === 'all' && idx < 2;
            const spanClass = isTopRowWide ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <Reveal key={item.id} delayMs={idx * 60} className={spanClass}>
                <article className="h-full group flex flex-col bg-white border-b border-[#E5E4E0] pb-6 transform-gpu transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 active:scale-[0.99]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B] rounded-sm"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#F0F0EC] rounded-sm mb-5 shadow-xs group-hover:shadow-md transition-shadow duration-300">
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

                  <div className="flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <p className="text-xs font-medium text-[#55575A] mb-1.5">
                        {item.categoryLabel}
                      </p>
                      <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#1F2124] leading-tight">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item)}
                          className="text-left hover:text-[#D9680E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B] rounded-sm"
                        >
                          {item.name}
                        </button>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#55575A]">
                        {item.shortDescription}
                      </p>
                      <p className="mt-2 text-xs text-[#D9680E]">
                        {item.catalogSeries.join(' · ')}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E5E4E0]/80 flex items-center justify-between gap-4">
                      <span className="text-xs text-[#55575A]">{item.controlOptions}</span>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F2124] hover:text-[#EF7B1B] transition-colors whitespace-nowrap group/link"
                      >
                        <span>View Specifications</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {showHoneycomb && (
          <Reveal className="mt-14 pt-12 border-t border-[#E5E4E0] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 bg-[#F6F6F4] border border-[#E5E4E0] p-8 rounded-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#55575A] mb-6">
                <span>Cellular Thermal Cross-Section</span>
                <span className="tabular-nums">25mm Hex Air Pocket</span>
              </div>
              <svg
                viewBox="0 0 360 190"
                role="img"
                aria-label="Diagram of Honeycomb cellular blind pockets trapping heat outdoors"
                className="w-full h-auto"
              >
                <rect x="0" y="0" width="360" height="190" fill="#FFFFFF" rx="2" />
                <line
                  x1="68"
                  y1="14"
                  x2="68"
                  y2="176"
                  stroke="#EF7B1B"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text
                  x="34"
                  y="34"
                  textAnchor="middle"
                  fill="#55575A"
                  fontSize="10"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Exterior
                </text>
                <text
                  x="34"
                  y="47"
                  textAnchor="middle"
                  fill="#55575A"
                  fontSize="10"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Sun Heat
                </text>
                <path
                  d="M18 82 H54 M48 76 L55 82 L48 88"
                  stroke="#EF7B1B"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M18 112 H54 M48 106 L55 112 L48 118"
                  stroke="#EF7B1B"
                  strokeWidth="1.5"
                  fill="none"
                />

                {[28, 66, 104, 142].map((cy, index) => (
                  <g key={cy}>
                    <polygon
                      points={`112,${cy} 140,${cy - 18} 214,${cy - 18} 242,${cy} 214,${cy + 18} 140,${cy + 18}`}
                      fill={index % 2 === 0 ? '#F0F0EC' : '#F8F8F6'}
                      stroke="#55575A"
                      strokeWidth="1.4"
                    />
                    <text
                      x="177"
                      y={cy + 3.5}
                      textAnchor="middle"
                      fill="#55575A"
                      fontSize="9"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Still Air Barrier
                    </text>
                  </g>
                ))}

                <text
                  x="304"
                  y="34"
                  textAnchor="middle"
                  fill="#1F2124"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Cooler
                </text>
                <text
                  x="304"
                  y="47"
                  textAnchor="middle"
                  fill="#1F2124"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Interior
                </text>
                <line x1="274" y1="74" x2="334" y2="74" stroke="#E5E4E0" strokeWidth="1" />
                <text
                  x="304"
                  y="96"
                  textAnchor="middle"
                  fill="#55575A"
                  fontSize="9.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Reduced AC
                </text>
                <text
                  x="304"
                  y="109"
                  textAnchor="middle"
                  fill="#55575A"
                  fontSize="9.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  heat gain
                </text>
                <text
                  x="304"
                  y="133"
                  textAnchor="middle"
                  fill="#55575A"
                  fontSize="9.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Acoustic
                </text>
                <text
                  x="304"
                  y="146"
                  textAnchor="middle"
                  fill="#55575A"
                  fontSize="9.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  softening
                </text>
              </svg>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#D9680E]">
                  {HONEYCOMB_COLLECTION.categoryLabel}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#1F2124] leading-tight">
                  {HONEYCOMB_COLLECTION.name}
                </h3>
              </div>
              <p className="text-[15px] leading-[1.68] text-[#55575A] max-w-[58ch]">
                {HONEYCOMB_COLLECTION.fullDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#E5E4E0]">
                {HONEYCOMB_COLLECTION.variants.map((variant) => (
                  <div key={variant.name} className="space-y-1">
                    <p className="text-sm font-semibold text-[#1F2124]">{variant.name}</p>
                    <p className="text-xs text-[#55575A] leading-relaxed">{variant.finish}</p>
                    <p className="text-xs text-[#D9680E]">{variant.bestFor}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectProduct(HONEYCOMB_COLLECTION)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#1F2124] text-[#1F2124] hover:bg-[#EF7B1B] hover:border-[#EF7B1B] hover:text-white rounded-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>View Cellular Specifications</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        )}

        <Reveal className="mt-14 pt-12 border-t border-[#E5E4E0]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F2124]">
              Specialized Blind Solutions
            </h3>
            <span className="text-xs text-[#55575A]">
              Engineered exclusively for residential &amp; commercial windows
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ADDITIONAL_OFFERINGS.map((offering) => (
              <div
                key={offering.name}
                className="flex flex-col justify-between gap-4 border-t border-[#E5E4E0] pt-5 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#D9680E]">{offering.category}</p>
                  <h4 className="font-display text-2xl font-semibold text-[#1F2124] leading-snug">
                    {offering.name}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#55575A]">{offering.description}</p>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2 text-xs">
                  <span className="font-semibold text-[#1F2124]">{offering.specHighlight}</span>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#D9680E] hover:text-[#1F2124] transition-colors whitespace-nowrap"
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
