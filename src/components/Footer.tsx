import { MapPin, Phone, Mail } from 'lucide-react';
import { ALL_COLLECTIONS, BRAND, BlindCollection } from '../data/catalog';
import { BrandLogo } from './BrandLogo';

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
    <footer className="bg-[#1E2430] text-slate-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
          <div className="lg:col-span-4 space-y-5">
            <a href="#top" aria-label={`${BRAND.name} home`} className="inline-flex items-center">
              <BrandLogo showWordmark variant="dark" />
            </a>

            <p className="text-[15px] leading-[1.68] text-slate-300 max-w-xs">
              {BRAND.tagline}
            </p>

            <div className="flex items-center gap-3 pt-1">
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
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#273041] text-white text-xs font-bold border border-white/15 hover:bg-[#EF7B1B] hover:border-[#EF7B1B] hover:-translate-y-0.5 transition-all duration-200"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-lg font-bold text-white">Quick Links</h3>
            <ul className="space-y-3 text-[15px] text-slate-300">
              <li>
                <a href="#top" className="hover:text-[#EF7B1B] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-[#EF7B1B] transition-colors">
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
            <h3 className="font-display text-lg font-bold text-white">Products</h3>
            <ul className="space-y-3 text-[15px] text-slate-300">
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
            <h3 className="font-display text-lg font-bold text-white">Contact Detail</h3>
            <div className="space-y-4 text-[15px] text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#EF7B1B] shrink-0 mt-1" strokeWidth={1.75} />
                <div className="leading-relaxed space-y-1.5">
                  <p>
                    <strong className="text-white">Gujarat Office:</strong>{' '}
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
                    className="inline-block text-sm font-semibold text-[#EF7B1B] hover:text-white underline underline-offset-4 transition-colors"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-5 h-5 text-[#EF7B1B] shrink-0 mt-0.5" strokeWidth={1.75} />
                <p>
                  <a
                    href={BRAND.phoneHref}
                    className="text-white font-semibold hover:text-[#EF7B1B] tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>{' '}
                  <span className="text-slate-400 text-sm">(Call / WhatsApp)</span>
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-5 h-5 text-[#EF7B1B] shrink-0 mt-0.5" strokeWidth={1.75} />
                <a href={BRAND.emailHref} className="hover:text-[#EF7B1B] break-all">
                  {BRAND.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 text-center text-sm text-slate-400">
          <p>
            © {year} {BRAND.legalName} · Part of SSG Furnishing Solutions Ltd. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
