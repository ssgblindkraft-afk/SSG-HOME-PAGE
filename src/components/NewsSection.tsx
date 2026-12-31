import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { NEWS_ITEMS, NewsClipping } from '../data/catalog';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

export function NewsSection() {
  const [activeClipping, setActiveClipping] = useState<NewsClipping | null>(null);

  useEffect(() => {
    if (!activeClipping) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveClipping(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeClipping]);

  return (
    <section id="news" className="bg-white border-b border-[#DCE0E7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-sm font-semibold text-[#D4660C]">Media &amp; Milestones</p>
          <h2 className="font-display text-3xl sm:text-[42px] font-bold text-[#1E2430] tracking-[-0.015em]">
            News
          </h2>
          <p className="text-base text-[#424B5C] leading-relaxed">
            Stay updated with the latest news, achievements, and milestones from SSG Furnishing
            &amp; Blind Kraft
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {NEWS_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <article className="h-full bg-[#F7F8FA] border border-[#DCE0E7] rounded-xl p-4 flex flex-col justify-between gap-4 transform-gpu transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-lg active:scale-[0.99]">
                <div className="space-y-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveClipping(item)}
                    aria-label={`Read press clipping: ${item.title}`}
                    className="block w-full overflow-hidden rounded-lg bg-white border border-[#DCE0E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
                  >
                    <div className={item.portrait ? 'aspect-[4/4.6]' : 'aspect-[16/10]'}>
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        fallbackTitle={item.source}
                        className="w-full h-full object-cover object-top hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                    </div>
                  </button>
                  <div className="space-y-1.5 px-1">
                    <p className="text-sm font-medium text-[#424B5C]">
                      {item.source} · {item.date}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#1E2430] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveClipping(item)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-[15px] font-semibold text-white bg-[#1E2430] hover:bg-[#EF7B1B] rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
                >
                  <span>Read More</span>
                  <ExternalLink className="w-4 h-4" strokeWidth={2} />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {activeClipping && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={() => setActiveClipping(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E2430]/80 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-lg border border-[#DCE0E7] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-[#DCE0E7]">
              <div>
                <p className="text-sm font-semibold text-[#D4660C]">
                  {activeClipping.source} · {activeClipping.date}
                </p>
                <h3
                  id="news-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-[#1E2430]"
                >
                  {activeClipping.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close press clipping"
                onClick={() => setActiveClipping(null)}
                className="inline-flex items-center justify-center w-10 h-10 text-[#1E2430] hover:bg-[#ECEFF4] rounded-md shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <div className="overflow-hidden rounded-md border border-[#DCE0E7] bg-[#F7F8FA]">
                <SafeImage
                  src={activeClipping.image}
                  alt={activeClipping.title}
                  fallbackTitle={activeClipping.title}
                  className="w-full h-auto max-h-[65vh] object-contain mx-auto"
                />
              </div>
              <p className="text-[15px] leading-relaxed text-[#424B5C]">{activeClipping.summary}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
