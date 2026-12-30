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
      <section id="craftsmanship" className="bg-[#F6F6F4] border-b border-[#E5E4E0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="text-xs sm:text-[13px] font-medium text-[#D9680E]">
                Our Heritage &amp; Standards
              </p>
              <h2 className="font-display text-3xl sm:text-[42px] font-semibold text-[#1F2124] leading-[1.1] text-balance">
                Backed by a decade of precision blind manufacturing.
              </h2>
              <p className="text-[15px] leading-[1.68] text-[#55575A]">
                {BRAND.name} ({BRAND.legalName}) brings the manufacturing depth of the{' '}
                <a
                  href={BRAND.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1F2124] underline underline-offset-4 decoration-[#EF7B1B] hover:text-[#D9680E] transition-colors"
                >
                  {BRAND.parentGroup}
                </a>{' '}
                directly to homeowners, architects, and businesses across Gujarat and India—from
                apartments and villas to commercial glass offices.
              </p>
              <p className="text-sm leading-relaxed text-[#55575A]">
                Our group has exhibited at{' '}
                <strong className="font-semibold text-[#1F2124]">
                  23+ national and international trade shows
                </strong>
                , including {TRADE_SHOWS.join(', ')}.
              </p>

              <div className="pt-4">
                <a
                  href={BRAND.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2124] border-b border-[#EF7B1B] pb-0.5 hover:text-[#D9680E] transition-colors"
                >
                  <span>Visit parent group ssgfurnishings.com</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-7 divide-y divide-[#E5E4E0] border-t border-b border-[#E5E4E0]">
              {CRAFT_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start transition-transform duration-200 hover:translate-x-1"
                >
                  <span className="sm:col-span-2 font-display text-2xl font-semibold text-[#EF7B1B] tabular-nums">
                    {pillar.index}.
                  </span>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="text-base sm:text-lg font-semibold text-[#1F2124]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-[1.68] text-[#55575A]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal delayMs={140} className="mt-14 pt-10 border-t border-[#E5E4E0]">
            <p className="text-xs font-medium text-[#55575A] mb-6">
              Quality &amp; Sustainability Compliance
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-6">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="space-y-1 transition-transform duration-200 hover:-translate-y-1"
                >
                  <p className="text-sm font-semibold text-[#1F2124]">{cert.name}</p>
                  <p className="text-xs text-[#55575A] leading-snug">{cert.scope}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="reviews" className="bg-white border-b border-[#E5E4E0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-3">
              <p className="text-xs sm:text-[13px] font-medium text-[#D9680E]">
                Customer Reviews
              </p>
              <h2 className="font-display text-3xl sm:text-[42px] font-semibold text-[#1F2124] leading-[1.1] text-balance">
                Trusted by homeowners and architects across India.
              </h2>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[#EF7B1B]" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <Star key={starIdx} className="w-4 h-4 fill-[#EF7B1B] text-[#EF7B1B]" />
                ))}
                <span className="ml-1.5 text-base font-semibold text-[#1F2124] tabular-nums">
                  4.9 / 5
                </span>
              </div>
              <p className="text-xs text-[#55575A]">
                Based on 194+ Google &amp; Justdial reviews across SSG group locations
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {CUSTOMER_REVIEWS.map((review, idx) => (
              <Reveal key={review.id} delayMs={idx * 70}>
                <figure className="h-full bg-[#F6F6F4] border border-[#E5E4E0] p-6 sm:p-8 rounded-sm flex flex-col justify-between gap-6 transform-gpu transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-md">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: review.rating }).map((_, sIdx) => (
                          <Star key={sIdx} className="w-3.5 h-3.5 fill-[#EF7B1B] text-[#EF7B1B]" />
                        ))}
                      </div>
                      <span className="text-xs text-[#55575A]">{review.date}</span>
                    </div>

                    <blockquote className="text-[15px] leading-[1.7] text-[#1F2124]">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="pt-4 border-t border-[#E5E4E0] flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <div>
                      <span className="font-semibold text-[#1F2124] text-sm">{review.name}</span>
                      <span className="mx-2 text-[#EF7B1B]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#55575A]">
                        {review.role}, {review.city}
                      </span>
                    </div>
                    <span className="text-[#D9680E] font-medium">{review.product}</span>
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
