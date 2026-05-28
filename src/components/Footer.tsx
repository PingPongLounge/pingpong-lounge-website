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
  { href: "/buchen/open-play", label: "Open Play" },
  { href: "/liga", label: "Liga" },
  { href: "/events", label: "Events & Turniere" },
];

const companyLinks = [
  { href: "/about", label: "Über uns" },
  { href: "/franchise", label: "Franchise" },
  { href: "/kontakt", label: "Kontakt" },
];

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
            <p className="text-grey text-sm leading-relaxed max-w-xs mt-4">
              Ping Pong. Drinks. Community.<br />
              6 Standorte in der Schweiz.
            </p>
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

          {/* Contact */}
          <div>
            <h4
              className="font-display font-bold text-cream-muted mb-4"
              style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.14em" }}
            >
              Kontakt
            </h4>
            <ul className="space-y-2 text-sm text-grey">
              <li>
                <a
                  href="mailto:info@pingponglounge.ch"
                  className="hover:text-pink transition-colors"
                >
                  info@pingponglounge.ch
                </a>
              </li>
              <li className="pt-2">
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
