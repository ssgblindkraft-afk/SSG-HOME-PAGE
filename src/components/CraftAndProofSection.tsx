import { Star, ArrowUpRight } from 'lucide-react';
import {
  BRAND,
  CERTIFICATIONS,
  CRAFT_PILLARS,
  CUSTOMER_REVIEWS,
  TRADE_SHOWS,
} from '../data/catalog';
import { Reveal } from './Reveal';

export function CraftAndProofSection() {
  return (
    <>
      {/* 30% Structural Soft-Slate Surface */}
      <section id="craftsmanship" className="bg-[#ECEFF4] border-b border-[#DCE0E7]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="text-sm font-semibold text-[#D4660C]">
                Our Heritage &amp; Standards
              </p>
              <h2 className="font-display text-3xl sm:text-[42px] font-bold text-[#1E2430] leading-[1.12] tracking-[-0.015em] text-balance">
                Backed by a decade of precision blind manufacturing.
              </h2>
              <p className="text-base leading-[1.7] text-[#424B5C]">
                {BRAND.name} ({BRAND.legalName}) brings the manufacturing depth of the{' '}
                <a
                  href={BRAND.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1E2430] font-semibold underline underline-offset-4 decoration-[#EF7B1B] hover:text-[#D4660C] transition-colors"
                >
                  {BRAND.parentGroup}
                </a>{' '}
                directly to homeowners, architects, and businesses across Gujarat and India—from
                apartments and villas to commercial glass offices.
              </p>
              <p className="text-[15px] leading-[1.68] text-[#424B5C]">
                Our group has exhibited at{' '}
                <strong className="font-semibold text-[#1E2430]">
                  23+ national and international trade shows
                </strong>
                , including {TRADE_SHOWS.join(', ')}.
              </p>

              <div className="pt-3">
                <a
                  href={BRAND.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1E2430] border-b-2 border-[#EF7B1B] pb-1 hover:text-[#D4660C] transition-colors"
                >
                  <span>Visit parent group ssgfurnishings.com</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CRAFT_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="bg-white border border-[#DCE0E7] rounded-lg p-6 space-y-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="font-display text-3xl font-bold text-[#EF7B1B] tabular-nums block">
                    {pillar.index}.
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#1E2430] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#424B5C]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal delayMs={140} className="mt-14 pt-10 border-t border-[#D3D9E2]">
            <p className="text-sm font-semibold text-[#1E2430] mb-6">
              Quality &amp; Sustainability Compliance
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-6">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="space-y-1 transition-transform duration-200 hover:-translate-y-1"
                >
                  <p className="text-[15px] font-bold text-[#1E2430]">{cert.name}</p>
                  <p className="text-sm text-[#424B5C] leading-snug">{cert.scope}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="reviews" className="bg-[#F7F8FA] border-b border-[#DCE0E7]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-3">
              <p className="text-sm font-semibold text-[#D4660C]">
                Customer Reviews
              </p>
              <h2 className="font-display text-3xl sm:text-[42px] font-bold text-[#1E2430] leading-[1.12] tracking-[-0.015em] text-balance">
                Trusted by homeowners and architects across India.
              </h2>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[#EF7B1B]" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <Star key={starIdx} className="w-5 h-5 fill-[#EF7B1B] text-[#EF7B1B]" />
                ))}
                <span className="ml-2 text-lg font-bold text-[#1E2430] tabular-nums">
                  4.9 / 5
                </span>
              </div>
              <p className="text-sm text-[#424B5C]">
                Based on 194+ Google &amp; Justdial reviews across SSG group locations
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {CUSTOMER_REVIEWS.map((review, idx) => (
              <Reveal key={review.id} delayMs={idx * 70}>
                <figure className="h-full bg-white border border-[#DCE0E7] p-7 sm:p-8 rounded-lg flex flex-col justify-between gap-6 transform-gpu transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-md">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: review.rating }).map((_, sIdx) => (
                          <Star key={sIdx} className="w-4 h-4 fill-[#EF7B1B] text-[#EF7B1B]" />
                        ))}
                      </div>
                      <span className="text-sm text-[#424B5C]">{review.date}</span>
                    </div>

                    <blockquote className="text-base leading-[1.72] text-[#1E2430]">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="pt-4 border-t border-[#ECEFF4] flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <div>
                      <span className="font-bold text-[#1E2430] text-[15px]">{review.name}</span>
                      <span className="mx-2 text-[#EF7B1B]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#424B5C]">
                        {review.role}, {review.city}
                      </span>
                    </div>
                    <span className="text-[#D4660C] font-semibold">{review.product}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
