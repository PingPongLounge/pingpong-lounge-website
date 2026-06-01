import Link from "next/link";
import type { LocationSpecial } from "@/data/locations";

// Icon-Mapping Tabler → SVG (inline, da Tabler-Webfont im App-Kontext nicht geladen wird)
const ICONS: Record<string, React.ReactNode> = {
  "ping-pong": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <circle cx="10" cy="9" r="6" /><path d="M7 14.5H13L12.5 20a2 2 0 0 1-4 0Z" /><circle cx="19" cy="5" r="2" />
    </svg>
  ),
  "users": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  "trophy": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <path d="M8 21h8M12 17v4M17 3h4l-1 5a4 4 0 0 1-4 3h-.5M7 3H3l1 5a4 4 0 0 0 4 3h.5M12 3v8a3 3 0 0 0 3 3H9a3 3 0 0 0 3-3V3" />
    </svg>
  ),
  "glass": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <path d="M5 2h14l-2 8a7 7 0 0 1-10 0L5 2Z" /><path d="M12 14v8" /><path d="M8 22h8" />
    </svg>
  ),
  "clock-24": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /><path d="M5 19.5v-2.5a1 1 0 0 1 1-1h1M9 16v4M5 17h4" />
    </svg>
  ),
  "school": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <path d="M22 9L12 5 2 9l10 4 10-4z" /><path d="M6 11v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" /><path d="M22 9v6" />
    </svg>
  ),
  "layout-grid": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="8" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /><rect x="13" y="13" width="8" height="8" rx="1" />
    </svg>
  ),
  "lock-open": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </svg>
  ),
  "tools-kitchen-2": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <path d="M19 3v12h-5c-.6 0-1-.4-1-1V3" /><path d="M13 7h6" /><path d="M5 3a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4V3H5Z" /><path d="M7 15v6" /><path d="M5 21h4" />
    </svg>
  ),
  "refresh": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <path d="M23 4v6h-6" /><path d="M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  ),
  "credit-card": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" />
    </svg>
  ),
  "map-pin": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
  "clock": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
    </svg>
  ),
};

function SpecialIcon({ name }: { name: string }) {
  return ICONS[name] ?? ICONS["ping-pong"];
}

export default function LocationSpecials({ specials }: { specials: LocationSpecial[] }) {
  if (!specials.length) return null;

  return (
    <div>
      <h2
        className="font-display font-bold text-grey uppercase mb-4"
        style={{ fontSize: "10px", letterSpacing: "0.14em" }}
      >
        Was diesen Standort besonders macht
      </h2>
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {specials.map((s) => (
          <div
            key={s.title}
            className="p-5 flex flex-col gap-3"
            style={{
              background: "#15161A",
              border: s.highlight ? "1px solid rgba(255,0,200,0.3)" : "1px solid #26282E",
              borderRadius: "8px",
            }}
          >
            {/* Icon + Title */}
            <div className="flex items-center gap-3">
              <span
                style={{
                  color: s.highlight ? "#FF00C8" : "#F5F1E8",
                  opacity: s.highlight ? 1 : 0.7,
                  flexShrink: 0,
                }}
                aria-hidden="true"
              >
                <SpecialIcon name={s.icon} />
              </span>
              <h3
                className="font-display font-bold text-cream uppercase"
                style={{ fontSize: "13px", letterSpacing: "0.04em", margin: 0 }}
              >
                {s.title}
              </h3>
              {s.highlight && (
                <span
                  className="font-display font-bold"
                  style={{
                    fontSize: "8px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#FF00C8",
                    background: "rgba(255,0,200,0.1)",
                    border: "1px solid rgba(255,0,200,0.3)",
                    borderRadius: "4px",
                    padding: "2px 6px",
                    whiteSpace: "nowrap",
                  }}
                >
                  Highlight
                </span>
              )}
            </div>

            {/* Beschreibung */}
            <p className="text-grey leading-relaxed" style={{ fontSize: "13px", flex: 1 }}>
              {s.desc}
            </p>

            {/* CTA */}
            {s.cta && (
              s.cta.external ? (
                <a
                  href={s.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-bold transition-colors"
                  style={{
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: s.highlight ? "#FF00C8" : "#A8AAB2",
                    textDecoration: "none",
                    alignSelf: "flex-start",
                  }}
                >
                  {s.cta.label} →
                </a>
              ) : (
                <Link
                  href={s.cta.href}
                  className="font-display font-bold transition-colors hover:text-cream"
                  style={{
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: s.highlight ? "#FF00C8" : "#A8AAB2",
                    textDecoration: "none",
                    alignSelf: "flex-start",
                  }}
                >
                  {s.cta.label} →
                </Link>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
