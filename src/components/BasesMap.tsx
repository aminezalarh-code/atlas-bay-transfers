import Link from "next/link";
import type { Locale } from "@/types";

export interface MapBase {
  code: string;
  label: string;
  href: string | null;
}

/**
 * Schematic map of the six bases (not to scale): the Atlantic coast as one soft curve, the bases
 * placed roughly where they are, and dashed roads between them. Each base links to its airport page.
 */
const POS: Record<string, { x: number; y: number; anchor: "start" | "end"; dx: number; dy: number }> = {
  TNG: { x: 214, y: 46, anchor: "start", dx: 14, dy: 5 },
  RBA: { x: 168, y: 118, anchor: "end", dx: -14, dy: -4 },
  CMN: { x: 142, y: 148, anchor: "end", dx: -14, dy: 10 },
  FEZ: { x: 250, y: 124, anchor: "start", dx: 14, dy: 5 },
  RAK: { x: 160, y: 236, anchor: "start", dx: 14, dy: 5 },
  AGA: { x: 96, y: 304, anchor: "start", dx: 14, dy: 5 },
};
const ROADS: [string, string][] = [
  ["TNG", "RBA"],
  ["RBA", "CMN"],
  ["CMN", "RAK"],
  ["RAK", "AGA"],
  ["RBA", "FEZ"],
  ["TNG", "FEZ"],
];

export function BasesMap({ bases, locale, title }: { bases: MapBase[]; locale: Locale; title: string }) {
  const byCode = new Map(bases.map((b) => [b.code, b]));
  return (
    <figure className="relative">
      <svg viewBox="0 0 330 360" className="h-auto w-full" role="group" aria-label={title}>
        <defs>
          <linearGradient id="sea" x1="0" x2="1">
            <stop offset="0" stopColor="#0e5b63" stopOpacity=".22" />
            <stop offset="1" stopColor="#0e5b63" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Atlantic + Mediterranean, then the coastline. */}
        <path d="M0 0H222C200 34 186 76 170 104C150 136 128 160 116 190C102 226 92 262 80 292C70 318 58 340 48 360H0Z" fill="url(#sea)" />
        <path d="M222 0C200 34 186 76 170 104C150 136 128 160 116 190C102 226 92 262 80 292C70 318 58 340 48 360" fill="none" stroke="#0e5b63" strokeOpacity=".45" strokeWidth="1.5" />
        <path d="M222 0C236 14 262 20 330 22" fill="none" stroke="#0e5b63" strokeOpacity=".35" strokeWidth="1.5" />
        <text x="22" y="226" className="fill-ocean-700/60 font-display text-[11px] italic" transform="rotate(-62 22 226)">
          {locale === "en" ? "Atlantic Ocean" : "Océan Atlantique"}
        </text>
        {/* Atlas mountains, drawn as soft ridges. */}
        <g fill="none" stroke="#b0471f" strokeOpacity=".28" strokeWidth="1.4" strokeLinejoin="round">
          <path d="M150 284l12-14 10 9 14-18 12 12 10-10 16 15" />
          <path d="M196 214l12-13 9 8 13-16 11 11 12-9 15 14" />
        </g>
        {ROADS.map(([a, b]) => (
          <line
            key={a + b}
            x1={POS[a].x}
            y1={POS[a].y}
            x2={POS[b].x}
            y2={POS[b].y}
            stroke="#c8562a"
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeLinecap="round"
            className="animate-dash"
          />
        ))}
        {Object.entries(POS).map(([code, p], i) => {
          const base = byCode.get(code);
          if (!base) return null;
          const dot = (
            <g className="group">
              <circle cx={p.x} cy={p.y} r="9" fill="#c8562a" opacity=".35" className="origin-center animate-pulse-ring" style={{ transformBox: "fill-box", animationDelay: `${i * 0.35}s` }} />
              <circle cx={p.x} cy={p.y} r="8" fill="#fdfaf4" stroke="#0e5b63" strokeWidth="3" className="transition-[r] group-hover:[r:10]" />
              <circle cx={p.x} cy={p.y} r="3" fill="#0e5b63" />
              <text x={p.x + p.dx} y={p.y + p.dy} textAnchor={p.anchor} className="fill-ink text-[13px] font-bold group-hover:fill-clay-600">
                {base.label}
              </text>
              <text x={p.x + p.dx} y={p.y + p.dy + 13} textAnchor={p.anchor} className="fill-ink-soft text-[10px] font-semibold tracking-[0.18em]">
                {code}
              </text>
            </g>
          );
          return base.href ? (
            <Link key={code} href={base.href} aria-label={`${base.label} (${code})`}>
              {dot}
            </Link>
          ) : (
            <g key={code}>{dot}</g>
          );
        })}
      </svg>
      <figcaption className="sr-only">{title}</figcaption>
    </figure>
  );
}
