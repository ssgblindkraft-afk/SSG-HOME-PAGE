import { MapPin, Phone, Mail } from 'lucide-react';
import { ALL_COLLECTIONS, BRAND, BlindCollection } from '../data/catalog';

interface FooterProps {
  onSelectProduct: (product: BlindCollection) => void;
}

const FOOTER_PRODUCT_LINKS = [
  { label: 'Zebra Blinds', id: 'zebra' },
  { label: 'Roller Blinds', id: 'roller' },
  { label: 'Roman Blinds', id: 'roman' },
  { label: 'Window Blinds', id: 'roller' },
  { label: 'Shangri-La Blinds', id: 'shangri-la' },
  { label: 'HoneyComb Blinds', id: 'honeycomb' },
  { label: 'Wooden Venetian Blinds', id: 'wooden-venetian' },
];

export function Footer({ onSelectProduct }: FooterProps) {
  const year = new Date().getFullYear();

  const handleProductClick = (id: string) => {
    const match = ALL_COLLECTIONS.find((item) => item.id === id);
    if (match) onSelectProduct(match);
  };

  return (
    <footer className="bg-white border-t border-[#E5E4E0] text-[#1F2124]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
          <div className="lg:col-span-4 space-y-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <img
                src="/assets/ssg-logo-transparent.png"
                alt="SSG logo"
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain"
              />
              <span className="font-display text-2xl font-bold text-[#1F2124]">
                {BRAND.name}
              </span>
            </a>

            <p className="font-display text-[17px] leading-[1.6] text-[#55575A] max-w-xs">
              {BRAND.tagline}
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {[
                {
                  label: 'in',
                  aria: 'SSG Furnishings on LinkedIn',
                  href: 'https://www.linkedin.com/company/ssgfurnishingsolutionsltd/',
                },
                {
                  label: 'IG',
                  aria: 'SSG Blinds on Instagram',
                  href: 'https://www.instagram.com/ssgblinds?igsh=MWxzdmlmdTg1NnMwMw==',
                },
                {
                  label: 'f',
                  aria: 'SSG Furnishings on Facebook',
                  href: 'https://www.facebook.com/share/rS6fCd1YsDhrrDKB/?mibextid=K35XfP',
                },
                {
                  label: 'YT',
                  aria: 'SSG Furnishing on YouTube',
                  href: 'https://youtube.com/@ssgfurnishing8079?si=nYJTL4_tjgA0da5B',
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.aria}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#1F2124] text-white text-[11px] font-bold hover:bg-[#EF7B1B] hover:-translate-y-0.5 transition-all duration-200"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#1F2124]">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#55575A]">
              <li>
                <a href="#top" className="hover:text-[#EF7B1B] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#news" className="text-[#EF7B1B] font-medium hover:text-[#D9680E] transition-colors">
                  News
                </a>
              </li>
              <li>
                <a href="#craftsmanship" className="hover:text-[#EF7B1B] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#EF7B1B] transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#EF7B1B] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#1F2124]">Products</h3>
            <ul className="space-y-2.5 text-sm text-[#55575A]">
              {FOOTER_PRODUCT_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleProductClick(item.id)}
                    className="text-left hover:text-[#EF7B1B] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#1F2124]">Contact Detail</h3>
            <div className="space-y-3 text-sm text-[#55575A]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#EF7B1B] shrink-0 mt-1" strokeWidth={1.75} />
                <div className="leading-snug space-y-1">
                  <p>
                    <strong className="text-[#1F2124]">Gujarat Office:</strong>{' '}
                    <a
                      href={BRAND.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#EF7B1B] transition-colors"
                    >
                      {BRAND.ahmedabadAddress}
                    </a>
                  </p>
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-semibold text-[#EF7B1B] hover:text-[#D9680E] underline underline-offset-4 transition-colors"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#1F2124] shrink-0 mt-0.5" strokeWidth={1.75} />
                <p>
                  Mobile / WhatsApp:{' '}
                  <a
                    href={BRAND.phoneHref}
                    className="text-[#1F2124] font-medium hover:text-[#EF7B1B] tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#1F2124] shrink-0 mt-0.5" strokeWidth={1.75} />
                <a href={BRAND.emailHref} className="hover:text-[#EF7B1B] break-all">
                  {BRAND.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E5E4E0] text-center text-xs text-[#55575A]">
          <p>
            © {year} {BRAND.legalName} · Part of SSG Furnishing Solutions Ltd. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
