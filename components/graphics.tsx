import Link from "next/link";
import { cities } from "@/lib/cities";

// Approximate positions of the nine cities, west to east. Schematic, not to scale.
const positions: Record<
  string,
  { x: number; y: number; label: "left" | "right" }
> = {
  goodyear: { x: 92, y: 190, label: "right" },
  peoria: { x: 188, y: 77, label: "left" },
  glendale: { x: 228, y: 109, label: "right" },
  phoenix: { x: 324, y: 182, label: "left" },
  scottsdale: { x: 436, y: 150, label: "right" },
  tempe: { x: 428, y: 198, label: "left" },
  mesa: { x: 516, y: 206, label: "right" },
  gilbert: { x: 548, y: 263, label: "right" },
  chandler: { x: 508, y: 295, label: "left" },
};

export function ValleyMap({
  active,
  className = "",
}: {
  active?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 660 370"
      role="img"
      aria-label="Map of the Phoenix area showing the nine cities Mint serves"
      className={`h-auto w-full ${className}`}
    >
      <path
        d="M40 200C30 110 130 30 250 40c80 6 150 40 230 70 90 34 160 80 150 160-8 62-90 80-170 66-70-12-120-40-200-46-90-7-250 20-260-90Z"
        className="fill-mint-soft"
      />
      <path
        d="M92 190C180 150 250 150 324 182s130 20 192 24M188 77c30 40 80 80 136 105M436 150c-4 30 10 80 72 145"
        className="fill-none stroke-white"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {cities.map((c) => {
        const p = positions[c.slug];
        const on = c.slug === active;
        return (
          <Link key={c.slug} href={`/arizona/${c.slug}`} className="group">
            {/* A generous invisible area so the marker is easy to tap. */}
            <rect
              x={p.label === "right" ? p.x - 16 : p.x - 96}
              y={p.y - 16}
              width="112"
              height="32"
              fill="transparent"
            />
            <circle
              cx={p.x}
              cy={p.y}
              r="8"
              style={{ animationDelay: `${(p.x % 7) * 300}ms` }}
              className={`map-ping ${on ? "fill-mint-deep" : "fill-mint-deep/60"}`}
            />
            {on && (
              <circle cx={p.x} cy={p.y} r="17" className="fill-mint-deep/25" />
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={on ? 8 : 6}
              className={`stroke-white transition-colors group-hover:fill-forest ${on ? "fill-forest" : "fill-mint-deep"}`}
              strokeWidth="2.5"
            />
            <text
              x={p.label === "right" ? p.x + 14 : p.x - 14}
              y={p.y + 5}
              textAnchor={p.label === "right" ? "start" : "end"}
              className={`fill-ink text-[21px] group-hover:underline sm:text-[15px] ${on ? "font-bold" : "font-medium"}`}
            >
              {c.name}
            </text>
          </Link>
        );
      })}
    </svg>
  );
}
