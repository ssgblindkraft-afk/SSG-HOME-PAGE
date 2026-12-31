import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Products', href: '#collections' },
  { label: 'About Us', href: '#craftsmanship' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'News', href: '#news' },
  { label: 'Contact', href: '#consultation' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE0E7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-8">
        <a
          href="#top"
          aria-label={`${BRAND.name} home`}
          className="inline-flex items-center whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B] rounded-sm"
        >
          <BrandLogo showWordmark variant="light" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[15px] font-semibold text-[#1E2430]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1.5 border-b-2 border-transparent hover:border-[#EF7B1B] hover:text-[#EF7B1B] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BRAND.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-6 py-2.5 text-[15px] font-semibold bg-[#EF7B1B] text-white hover:bg-[#D4660C] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 rounded-md whitespace-nowrap shrink-0 shadow-sm hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B] focus-visible:ring-offset-2"
          >
            <span>Order Online</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1E2430] hover:bg-[#ECEFF4] rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#DCE0E7] bg-white px-5 py-4 space-y-1 shadow-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3.5 text-base font-semibold text-[#1E2430] border-b border-[#ECEFF4] hover:text-[#EF7B1B] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4">
            <a
              href={BRAND.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-5 py-3.5 text-[15px] font-semibold bg-[#EF7B1B] text-white hover:bg-[#D4660C] rounded-md transition-colors"
            >
              <span>Order Online</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
