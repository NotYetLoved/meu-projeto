interface Props {
  className?: string;
  showWordmark?: boolean;
}

export function KalunduLogo({ className = "", showWordmark = true }: Props) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative h-8 w-8">
        <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="kal-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--gold-soft)" />
              <stop offset="100%" stopColor="var(--gold)" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="15" fill="none" stroke="url(#kal-grad)" strokeWidth="1.2" />
          <path
            d="M10 8 L10 24 M10 16 L22 8 M10 16 L22 24"
            stroke="url(#kal-grad)"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
      {showWordmark && (
        <span className="font-serif text-lg tracking-wide text-foreground">
          Kalundu
        </span>
      )}
    </div>
  );
}
