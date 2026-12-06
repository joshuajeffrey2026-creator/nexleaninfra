interface BrandMarkProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function BrandMark({ variant = 'light', className = 'w-9 h-9' }: BrandMarkProps) {
  const accentStroke = variant === 'light' ? '#006D30' : '#79DB8D';
  return (
    <svg className={`${className} shrink-0`} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M9 26V10L20 22V10"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M24 14H28M24 18H28M24 22H28"
        stroke={accentStroke}
        strokeWidth="2.25"
        strokeLinecap="square"
      />
    </svg>
  );
}
