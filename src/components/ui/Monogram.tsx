/** Custom JM monogram: a J and an M sharing one vertical stroke, set in a hairline frame. */
export function Monogram({ size = 30, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden className={className}>
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
      <path
        d="M8 9.5v9.2a3.3 3.3 0 0 1-6.0 1.9"
        transform="translate(4 0)"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 22.5V9.5l5 7.2 5-7.2v13" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
