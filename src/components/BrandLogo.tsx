interface BrandLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md';
}

const TRANSPARENT_LOGO_SRC = '/assets/ssg-logo-transparent.png';

export function BrandLogo({ showWordmark = true, size = 'md' }: BrandLogoProps) {
  const heightClass = size === 'sm' ? 'h-9' : 'h-10 sm:h-11';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <img
        src={TRANSPARENT_LOGO_SRC}
        alt="SSG — Satisfies Your Taste"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain shrink-0`}
      />
      {showWordmark && (
        <span className="hidden sm:inline-block pl-3 border-l border-[#E5E4E0] font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1F2124]">
          BlindKraft
        </span>
      )}
    </span>
  );
}
