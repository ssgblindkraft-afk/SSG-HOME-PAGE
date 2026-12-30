import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { BRAND, HERO_IMAGE, PROOF_METRICS } from '../data/catalog';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

export function HeroSection() {
  return (
    <section id="top" className="bg-white border-b border-[#E5E4E0]">
      <div className="relative min-h-[470px] sm:min-h-[550px] lg:min-h-[600px] flex items-center justify-center overflow-hidden bg-[#1F2124]">
        <SafeImage
          src={HERO_IMAGE}
          alt="Custom window blinds by SSG BlindKraft inside a sunlit modern interior"
          loading="eager"
          fallbackTitle="SSG BlindKraft Window Blinds"
          className="absolute inset-0 w-full h-full object-cover object-center hero-slow-zoom will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/48 to-black/72"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-20 text-center text-white space-y-6">
          <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-white/90">
            {BRAND.parentGroup} · Ahmedabad &amp; Pan-India · Since {BRAND.foundedYear}
          </p>

          <h1 className="font-display font-semibold text-white leading-[1.06] tracking-[-0.01em] text-balance text-[clamp(2.6rem,5.2vw,4.6rem)]">
            SSG BlindKraft
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-[1.65] text-white/90">
            {BRAND.tagline}. Custom-engineered Roller, Zebra, Wooden Venetian, Roman, Honeycomb,
            and Shangri-La blinds for modern homes and workspaces.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BRAND.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#EF7B1B] text-white hover:bg-[#D9680E] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 rounded-[4px] whitespace-nowrap shrink-0 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Order Online</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </a>

            <a
              href="#collections"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white border border-white/80 hover:bg-white hover:text-[#1F2124] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 rounded-[4px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Collections</span>
              <ArrowDown className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>

      <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
        {PROOF_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="text-center sm:text-left space-y-1 transition-transform duration-200 hover:-translate-y-1"
          >
            <p className="font-display text-3xl sm:text-[36px] font-semibold text-[#EF7B1B] leading-none tabular-nums">
              {metric.value}
            </p>
            <p className="text-sm font-semibold text-[#1F2124] pt-1">{metric.label}</p>
            <p className="text-xs text-[#55575A]">{metric.detail}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
