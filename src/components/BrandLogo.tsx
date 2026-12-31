interface BrandLogoProps {
  showWordmark?: boolean;
  variant?: 'light' | 'dark';
}

const TRANSPARENT_LOGO_SRC = '/assets/ssg-logo-transparent.png';

export function BrandLogo({ showWordmark = true, variant = 'light' }: BrandLogoProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center justify-center rounded-md shrink-0 ${
          isDark ? 'bg-white px-2.5 py-1.5 shadow-sm' : ''
        }`}
      >
        <img
          src={TRANSPARENT_LOGO_SRC}
          alt="SSG — Satisfies Your Taste"
          referrerPolicy="no-referrer"
          className={`${isDark ? 'h-9' : 'h-11'} w-auto object-contain shrink-0`}
        />
      </span>
      {showWordmark && (
        <span
          className={`hidden sm:inline-block pl-3 border-l font-display text-xl sm:text-[22px] font-bold tracking-tight ${
            isDark
              ? 'border-white/25 text-white'
              : 'border-[#DCE0E7] text-[#1E2430]'
          }`}
        >
          Blind Kraft
        </span>
      )}
    </span>
  );
}
