import Link from "next/link";

const locations = [
  { name: "Zürich Oerlikon", slug: "oerlikon" },
  { name: "Zürich Langstrasse", slug: "langstrasse" },
  { name: "Glattbrugg 24/7", slug: "glattbrugg" },
  { name: "Basel", slug: "basel" },
  { name: "Luzern", slug: "luzern" },
  { name: "St. Gallen", slug: "st-gallen" },
];

const navLinks = [
  { href: "/buchen", label: "Tisch buchen" },
  { href: "/open-game", label: "Open Game" },
  { href: "/liga", label: "Liga" },
  { href: "/events", label: "Events & Turniere" },
];

const companyLinks = [
  { href: "/about", label: "Über uns" },
  { href: "/franchise", label: "Franchise" },
  { href: "/kontakt", label: "Kontakt" },
];

// WhatsApp Business Nummer — ohne + und Leerzeichen
const WHATSAPP_NUMBER = "41795505456";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hallo%20Ping%20Pong%20Lounge%20%F0%9F%8F%93`;

// Social Media
const INSTAGRAM_URL = "https://www.instagram.com/pingponglounge_ch";

export default function Footer() {
  return (
    <footer
      className="border-t mt-16"
      style={{ borderColor: "#26282E", background: "#0A0A0C" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-pingpong-lounge-white.svg"
                alt="Ping Pong Lounge"
                style={{ height: "32px", width: "auto", display: "block" }}
              />
            </div>
            <p className="text-grey text-sm leading-relaxed max-w-xs mt-4 mb-5">
              Ping Pong. Drinks. Community.<br />
              6 Standorte in der Schweiz.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-grey hover:text-cream transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}>
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-grey hover:text-cream transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}>
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Locations */}
          <div>
            <h4
              className="font-display font-bold text-cream-muted mb-4"
              style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.14em" }}
            >
              Standorte
            </h4>
            <ul className="space-y-2">
              {locations.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="text-grey hover:text-cream text-sm transition-colors"
                  >
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="font-display font-bold text-cream-muted mb-4"
              style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.14em" }}
            >
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-grey hover:text-cream text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Unternehmen */}
          <div>
            <h4
              className="font-display font-bold text-cream-muted mb-4"
              style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.14em" }}
            >
              Unternehmen
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-grey hover:text-cream text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h4
              className="font-display font-bold text-cream-muted mb-4"
              style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.14em" }}
            >
              Kontakt
            </h4>
            <ul className="space-y-3 text-sm text-grey">
              <li>
                <a
                  href="mailto:info@pingponglounge.ch"
                  className="hover:text-cream transition-colors"
                >
                  info@pingponglounge.ch
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-cream transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, flexShrink: 0 }}>
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  WhatsApp schreiben
                </a>
              </li>
              <li className="pt-1">
                <Link href="/kontakt" className="btn btn-pink btn-sm">
                  Kontakt aufnehmen
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ borderColor: "#26282E" }}
        >
          <p className="text-grey" style={{ fontSize: "12px" }}>
            © {new Date().getFullYear()} Ping Pong Lounge. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-5">
            {[
              { href: "/impressum", label: "Impressum" },
              { href: "/datenschutz", label: "Datenschutz" },
              { href: "/agb", label: "AGB" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-grey hover:text-cream-muted transition-colors"
                style={{ fontSize: "12px" }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
