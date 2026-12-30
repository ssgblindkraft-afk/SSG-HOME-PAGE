import { useEffect, useState } from 'react';
import { ChevronUp, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/catalog';

export function FloatingWhatsApp() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-5 left-5 z-30 inline-flex items-center justify-center w-10 h-10 rounded-[4px] bg-[#EF7B1B] text-white shadow-md hover:bg-[#D9680E] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B] focus-visible:ring-offset-2"
        >
          <ChevronUp className="w-5 h-5" strokeWidth={2.25} />
        </button>
      )}

      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${BRAND.name} on WhatsApp`}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] text-white border-[3px] border-white shadow-lg hover:brightness-95 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-6 h-6 fill-white text-white" strokeWidth={1.75} />
      </a>
    </>
  );
}
