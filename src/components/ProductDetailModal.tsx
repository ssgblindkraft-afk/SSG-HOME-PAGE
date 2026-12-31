import { useEffect } from 'react';
import { X, MessageCircle, Check } from 'lucide-react';
import { BRAND, BlindCollection } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: BlindCollection | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappText = encodeURIComponent(
    `Hello SSG Blind Kraft, I would like specifications and fabric catalog details for ${product.name}.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E2430]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#DCE0E7] rounded-lg shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-[#DCE0E7]">
          <span className="text-sm font-semibold text-[#D4660C]">{product.categoryLabel}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications"
            className="inline-flex items-center justify-center w-10 h-10 text-[#1E2430] hover:bg-[#ECEFF4] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {product.image && (
              <div className="md:col-span-5 aspect-[4/3] overflow-hidden bg-[#ECEFF4] rounded-md">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackTitle={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className={product.image ? 'md:col-span-7 space-y-3' : 'md:col-span-12 space-y-3'}>
              <h2
                id="modal-product-title"
                className="font-display text-3xl sm:text-4xl font-bold text-[#1E2430] leading-tight"
              >
                {product.name}
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#424B5C]">
                {product.fullDescription}
              </p>
              <p className="text-sm font-semibold text-[#1E2430] pt-1">
                Series: {product.catalogSeries.join(' · ')}
              </p>
            </div>
          </div>

          <div className="border-t border-[#ECEFF4] pt-6">
            <h3 className="font-display text-2xl font-bold text-[#1E2430] mb-4">
              Available Series &amp; Finishes
            </h3>
            <div className="divide-y divide-[#ECEFF4] border-t border-b border-[#ECEFF4]">
              {product.variants.map((variant) => (
                <div
                  key={variant.name}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-[15px] font-bold text-[#1E2430]">{variant.name}</p>
                    <p className="text-sm text-[#424B5C]">{variant.finish}</p>
                  </div>
                  <p className="text-sm font-semibold text-[#D4660C] shrink-0">
                    {variant.bestFor}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[15px]">
            <div>
              <h4 className="font-bold text-[#1E2430] mb-3">Technical Highlights</h4>
              <ul className="space-y-2.5 text-[#424B5C]">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#EF7B1B] shrink-0 mt-1" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3 text-[#424B5C]">
              <div>
                <p className="text-sm font-bold text-[#1E2430]">Light Control</p>
                <p>{product.lightControl}</p>
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E2430]">Operation &amp; Mounting</p>
                <p>
                  {product.controlOptions} · {product.mountingOptions}
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E2430]">Sizing &amp; Span</p>
                <p>{product.maxWidthNote}</p>
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E2430]">Warranty Coverage</p>
                <p>{product.warranty}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#ECEFF4] flex flex-wrap items-center justify-between gap-4">
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold bg-[#EF7B1B] text-white hover:bg-[#D4660C] rounded-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Request Catalog on WhatsApp</span>
            </a>
            <p className="text-sm text-[#424B5C]">
              Ideal for: <span className="text-[#1E2430] font-semibold">{product.idealFor}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
