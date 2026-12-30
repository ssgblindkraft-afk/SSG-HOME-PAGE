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
    `Hello SSG BlindKraft, I would like specifications and fabric catalog details for ${product.name}.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2124]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#E5E4E0] rounded-sm shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-[#E5E4E0]">
          <span className="text-xs font-medium text-[#55575A]">{product.categoryLabel}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications"
            className="inline-flex items-center justify-center w-9 h-9 text-[#1F2124] hover:bg-[#F6F6F4] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {product.image && (
              <div className="md:col-span-5 aspect-[4/3] overflow-hidden bg-[#F0F0EC] rounded-sm">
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
                className="font-display text-3xl sm:text-4xl font-semibold text-[#1F2124] leading-tight"
              >
                {product.name}
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#55575A]">
                {product.fullDescription}
              </p>
              <p className="text-xs text-[#D9680E] pt-1">
                Series: {product.catalogSeries.join(' · ')}
              </p>
            </div>
          </div>

          <div className="border-t border-[#E5E4E0] pt-6">
            <h3 className="font-display text-2xl font-semibold text-[#1F2124] mb-4">
              Available Series &amp; Finishes
            </h3>
            <div className="divide-y divide-[#E5E4E0] border-t border-b border-[#E5E4E0]">
              {product.variants.map((variant) => (
                <div
                  key={variant.name}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1F2124]">{variant.name}</p>
                    <p className="text-xs text-[#55575A]">{variant.finish}</p>
                  </div>
                  <p className="text-xs font-medium text-[#D9680E] shrink-0">
                    {variant.bestFor}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-semibold text-[#1F2124] mb-3">Technical Highlights</h4>
              <ul className="space-y-2 text-[#55575A]">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#EF7B1B] shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3 text-[#55575A]">
              <div>
                <p className="text-xs font-semibold text-[#1F2124]">Light Control</p>
                <p>{product.lightControl}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1F2124]">Operation &amp; Mounting</p>
                <p>
                  {product.controlOptions} · {product.mountingOptions}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1F2124]">Sizing &amp; Span</p>
                <p>{product.maxWidthNote}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1F2124]">Warranty Coverage</p>
                <p>{product.warranty}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E4E0] flex flex-wrap items-center justify-between gap-4">
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#EF7B1B] text-white hover:bg-[#D9680E] rounded-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Request Catalog on WhatsApp</span>
            </a>
            <p className="text-xs text-[#55575A]">
              Ideal for: <span className="text-[#1F2124] font-medium">{product.idealFor}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
