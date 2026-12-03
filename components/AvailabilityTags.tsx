/**
 * Availability status: two pills in the left column's "Availability" section.
 * Text matches the column's body size (19px) so the status reads at a glance;
 * panel-toned chips with a coloured dot keep them quiet.
 */
const TAGS = [
  { label: "Booked until end 2026", dot: "rgba(248,113,113,0.85)" },
  { label: "Open in Jan 2027", dot: "rgba(134,239,172,0.85)" },
];

export function AvailabilityTags({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {TAGS.map(({ label, dot }) => (
        <span
          key={label}
          className="fade-unit inline-flex items-center gap-2.5 text-[19px] leading-none text-white/70 pl-4 pr-5 py-3 rounded-full"
          style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
        >
          <span
            aria-hidden
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: dot }}
          />
          {label}
        </span>
      ))}
    </div>
  );
}
