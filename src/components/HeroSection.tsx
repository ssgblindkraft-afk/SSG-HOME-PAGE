import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { BRAND, HERO_IMAGE, PROOF_METRICS } from '../data/catalog';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

export function HeroSection() {
  return (
    <section id="top" className="bg-white border-b border-[#DCE0E7]">
      <div className="relative min-h-[500px] sm:min-h-[580px] lg:min-h-[620px] flex items-center justify-center overflow-hidden bg-[#1E2430]">
        <SafeImage
          src={HERO_IMAGE}
          alt="Custom window blinds by SSG Blind Kraft inside a sunlit modern interior"
          loading="eager"
          fallbackTitle="SSG Blind Kraft Window Blinds"
          className="absolute inset-0 w-full h-full object-cover object-center hero-slow-zoom will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1E2430]/75 via-[#1E2430]/58 to-[#1E2430]/82"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-20 text-center text-white space-y-6">
          <p className="text-sm sm:text-[15px] font-medium tracking-[0.04em] text-slate-200">
            {BRAND.parentGroup} · Gujarat &amp; Pan-India · Since {BRAND.foundedYear}
          </p>

          <h1 className="font-display font-bold text-white leading-[1.06] tracking-[-0.02em] text-balance text-[clamp(2.85rem,5.5vw,4.75rem)]">
            SSG Blind Kraft
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-[19px] leading-[1.65] text-slate-100 font-normal">
            {BRAND.tagline}. Custom Roller, Zebra, Wooden Venetian, Roman, Honeycomb, and
            Shangri-La blinds built for modern homes and offices.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BRAND.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold bg-[#EF7B1B] text-white hover:bg-[#D4660C] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 rounded-md whitespace-nowrap shrink-0 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Order Online</span>
              <ArrowUpRight className="w-5 h-5" strokeWidth={2.25} />
            </a>

            <a
              href="#collections"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold text-white bg-white/10 backdrop-blur-xs border border-white/60 hover:bg-white hover:text-[#1E2430] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Collections</span>
              <ArrowDown className="w-4 h-4" strokeWidth={2.25} />
            </a>
          </div>
        </div>
      </div>

      {/* 30% Structural Deep Slate Proof Band anchoring the Hero */}
      <div className="bg-[#1E2430] text-white">
        <Reveal className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {PROOF_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="text-center sm:text-left space-y-1.5 transition-transform duration-200 hover:-translate-y-1"
            >
              <p className="font-display text-3xl sm:text-[40px] font-bold text-[#EF7B1B] leading-none tabular-nums">
                {metric.value}
              </p>
              <p className="text-[15px] sm:text-base font-semibold text-white pt-1">
                {metric.label}
              </p>
              <p className="text-sm text-slate-300">{metric.detail}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
