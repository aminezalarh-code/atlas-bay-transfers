/**
 * AtlasTaxiTransfers logo (style B, 2026-12-09, redrawn as vector from the Canva option "taxi roof
 * sign"): a yellow taxi roof sign with "TAXI" and the Atlas peaks, next to the word mark
 * "Atlas·Taxi·Transfers" (Taxi in gold). Inline SVG: crisp at every size, no request.
 * Static copies for other uses: public/brand/*.svg and src/app/icon.svg.
 */
export function LogoMark({ className = "h-10 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 46" className={className} aria-hidden="true" focusable="false">
      <path d="M14.5 6.5Q15.6 2.5 19.8 2.5h24.4q4.2 0 5.3 4L57 36H7z" fill="#ffc20e" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
      <rect x="2" y="36" width="60" height="7" rx="2.5" fill="#111" />
      <text x="32" y="18" textAnchor="middle" fontSize="11.5" fontWeight="900" letterSpacing="0.5" fill="#111" fontFamily="Arial Black, Arial, sans-serif">
        TAXI
      </text>
      <path d="M12 34 21.5 23l4.5 4.6 6.8-8.6 7.6 8.8 3.6-3.1L52 34z" fill="#111" />
      <path d="m32.8 19-2.4 3 1.6-.4 1 1.3 1.1-1z" fill="#ffc20e" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const main = tone === "dark" ? "text-ink" : "text-white";
  const taxi = tone === "dark" ? "text-gold-700" : "text-saffron-600";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className="h-9 w-[3.1rem] shrink-0 sm:h-10 sm:w-14" />
      <span className={`text-[1.12rem] font-extrabold leading-none tracking-[-0.02em] sm:text-[1.3rem] ${main}`}>
        Atlas<span className={taxi}>Taxi</span>Transfers
      </span>
    </span>
  );
}
