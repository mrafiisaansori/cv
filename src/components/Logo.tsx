// "RI" monogram: a drawn R and a slab I in a thin ring. Same letterforms as app/icon.svg.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle
        cx="24"
        cy="24"
        r="23.2"
        strokeWidth="1.2"
        className="fill-surface stroke-brandHi/45 transition-colors duration-200 group-hover:stroke-brandHi/90"
      />
      <path d="M12 33V15h7a4.6 4.6 0 0 1 0 9.2H12M18.5 24.2 24 33" strokeWidth="2.8" className="stroke-ink" />
      <path d="M31.5 15v18M28 15h7M28 33h7" strokeWidth="2.8" className="stroke-brandHi" />
    </svg>
  );
}
