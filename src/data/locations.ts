// Buchungssystem pro Standort.
// "planyo"     → Planyo API (Standard)
// "eversports" → Eversports Widget/Link (z.B. Glattbrugg bis QR-System steht)
// "none"       → kein Online-Buchungssystem (noch nicht live)
export type BookingSystem = "planyo" | "eversports" | "none";

// Planyo Resource-IDs pro Standort und Typ.
// Resource-Typen:
//   table        → normale Tischbuchung (Sharing: disabled)
//   open-game    → Open Game Session (Sharing: always possible)
//   private      → Privatanlass / exklusive Buchung (blockiert Kalender)
//   event        → Turnier, Liga-Abend, öffentlicher Event
export type PlanyoResources = {
  table?: string;
  openGame?: string;
  private?: string;
  event?: string;
};

// Eversports-Konfiguration (für Standorte die Eversports nutzen).
// widgetUrl  → Platzbuchungswidget iframe-URL (Settings → Platzbuchungswidget → "Link zum Widget")
// widgetId   → neues Widget (Settings → Widgets [NEU] → data-eversports-widget-id)
// bookingUrl → direkter Link (Fallback / Button)
export type EversportsConfig = {
  widgetUrl?: string;
  widgetId?: string;
  bookingUrl?: string;
};

// Specials: standortspezifische Highlight-Karten.
// icon → Tabler Icon Name (outline), title/desc → Text, cta → optionaler Button.
export type LocationSpecial = {
  icon: string;
  title: string;
  desc: string;
  cta?: { label: string; href: string; external?: boolean };
  highlight?: boolean;
};

// Öffnungstage als Wochentage (0=So, 1=Mo, 2=Di, 3=Mi, 4=Do, 5=Fr, 6=Sa)
// Wird vom Kalender genutzt um Offen/Geschlossen anzuzeigen.
export type Location = {
  slug: string;
  name: string;
  city: string;
  address: string;
  mapsUrl: string;
  tables: number;
  beerPongTables?: number;
  tag?: string | null;
  openDays: number[];
  hours: { day: string; time: string }[];
  description: string;
  features: string[];
  photo: string;
  bookingSystem: BookingSystem;
  planyo: PlanyoResources;
  eversports?: EversportsConfig;
  specials: LocationSpecial[];
};

export const locations: Location[] = [
  {
    slug: "oerlikon",
    name: "Oerlikon",
    city: "Zürich",
    address: "Siewerdtstrasse 71, 8050 Zürich-Oerlikon",
    mapsUrl: "https://maps.google.com/?q=Siewerdtstrasse+71,+8050+Zürich",
    tables: 7,
    beerPongTables: 2,
    tag: null,
    openDays: [2, 3, 4, 5, 6], // Di–Sa
    hours: [
      { day: "Di – Mi", time: "18:00 – 22:00" },
      { day: "Do", time: "18:00 – 23:00" },
      { day: "Fr", time: "18:00 – 02:00" },
      { day: "Sa", time: "19:00 – 02:00" },
    ],
    description:
      "Unser Flaggschiff im Sektor 11 — 7 Premium-Tischtennistische, 2 Beer Pong Tische, Bar und Lounge. Der perfekte Spot für Afterwork, Gruppen oder einen entspannten Spielabend.",
    features: ["7 Ping Pong Tische", "2 Beer Pong Tische", "Bar & Drinks", "Lounge-Bereich", "Teamevents bis 150 Personen"],
    photo: "/assets/loc-oerlikon.jpg",
    specials: [
      {
        icon: "ping-pong",
        title: "Beer Pong",
        desc: "2 dedizierte Beer Pong Tische — perfekt für Gruppen und Abende mit Freunden.",
        cta: { label: "Tisch buchen", href: "https://www.planyo.com/booking.php?calendar=47844&resource_id=212834", external: true },
      },
      {
        icon: "users",
        title: "Events bis 150 Personen",
        desc: "Firmenevents, Geburtstage, Teambuilding — wir planen alles. Bar, Lounge und alle 7 Tische.",
        cta: { label: "Event anfragen", href: "/events" },
      },
      {
        icon: "trophy",
        title: "Liga & Open Game",
        desc: "Flaggschiff-Standort der PPL Liga. Open Game Sessions mittwochs — kein Partner nötig.",
        cta: { label: "Open Game buchen", href: "/open-game" },
      },
      {
        icon: "glass",
        title: "Bar & Lounge",
        desc: "Vollausgestattete Bar mit Cocktails, Bier, Shots. Lounge-Bereich zum Chillen zwischen den Matches.",
      },
    ],
    bookingSystem: "planyo",
    planyo: {
      table:    "142166",                            // Ping Pong Oerlikon
      openGame: process.env.PLANYO_OG_OERLIKON      || "",
      private:  process.env.PLANYO_PRIVATE_OERLIKON || "",
      event:    process.env.PLANYO_EVENT_OERLIKON   || "",
    },
  },
  {
    slug: "langstrasse",
    name: "Langstrasse",
    city: "Zürich",
    address: "Langstrasse 84, 8004 Zürich",
    mapsUrl: "https://maps.google.com/?q=Langstrasse+84,+8004+Zürich",
    tables: 5,
    beerPongTables: 2,
    tag: null,
    openDays: [2, 3, 4, 5, 6], // Di–Sa
    hours: [
      { day: "Di", time: "19:00 – 22:00" },
      { day: "Mi", time: "18:00 – 22:00" },
      { day: "Do", time: "18:00 – 00:00" },
      { day: "Fr – Sa", time: "18:00 – 21:00" },
    ],
    description:
      "Mitten im pulsierenden Langstrassenquartier — 5 Tische, 2 Beer Pong Tische und coole Atmosphäre. Vorbuchen empfohlen, vor allem am Wochenende.",
    features: ["5 Ping Pong Tische", "2 Beer Pong Tische", "Bar & Drinks", "Zentrale Lage"],
    photo: "/assets/loc-langstrasse.jpg",
    specials: [
      {
        icon: "ping-pong",
        title: "Beer Pong",
        desc: "2 Beer Pong Tische — spontane Partien oder als Ergänzung zum Tischtennis-Abend.",
        cta: { label: "Tisch buchen", href: "https://www.planyo.com/booking.php?calendar=47844&resource_id=206740", external: true },
      },
      {
        icon: "map-pin",
        title: "Mitten in Zürich",
        desc: "Langstrasse — Zürichs lebendigster Ausgehbezirk. Direkt erreichbar mit ÖV, Tram und zu Fuss.",
      },
      {
        icon: "clock",
        title: "Afterwork & Nightlife",
        desc: "Ab 18 Uhr geöffnet — ideal nach der Arbeit oder als Start in den Abend.",
        cta: { label: "Buchen", href: "https://www.planyo.com/booking.php?calendar=47844&resource_id=206740", external: true },
      },
    ],
    bookingSystem: "planyo",
    planyo: {
      table:    "206740",                               // Ping Pong Langstrasse
      openGame: process.env.PLANYO_OG_LANGSTRASSE      || "",
      private:  process.env.PLANYO_PRIVATE_LANGSTRASSE || "",
      event:    process.env.PLANYO_EVENT_LANGSTRASSE   || "",
    },
  },
  {
    slug: "glattbrugg",
    name: "Glattbrugg",
    city: "Zürich",
    address: "Sägereistrasse 21, 8152 Opfikon",
    mapsUrl: "https://maps.google.com/?q=Sägereistrasse+21,+8152+Opfikon",
    tables: 9,
    tag: "24/7",
    openDays: [0, 1, 2, 3, 4, 5, 6], // täglich 24/7
    hours: [
      { day: "Mo – So", time: "00:00 – 24:00" },
    ],
    description:
      "Der erste 24/7 Standort der Ping Pong Lounge — jederzeit spielen, ganz ohne feste Öffnungszeiten. Self-Check-in per QR-Code nach Buchung. 1 Minute Fussweg vom Bahnhof Glattbrugg.",
    features: ["9 Ping Pong Tische", "24/7 geöffnet", "QR Self-Check-in", "1 Min vom Bahnhof", "Parkplätze vorhanden"],
    photo: "/assets/loc-glattbrugg.jpg",
    specials: [
      {
        icon: "clock-24",
        title: "24/7 geöffnet",
        desc: "Jederzeit spielen — Nacht, Wochenende, Feiertag. Self-Check-in per QR-Code nach Buchung. 1 Min vom Bahnhof Glattbrugg.",
        highlight: true,
        cta: { label: "Jetzt buchen", href: "https://www.eversports.ch/widget/w/5a5zxf", external: true },
      },
      {
        icon: "school",
        title: "Training buchen",
        desc: "Professionelles Tischtennis-Training — Anfänger bis Fortgeschritten. Einzel- und Gruppentraining via Eversports buchbar.",
        highlight: true,
        cta: { label: "Training buchen", href: "https://www.eversports.ch/widget/w/5a5zxf", external: true },
      },
      {
        icon: "layout-grid",
        title: "9 Tische — grösster Standort",
        desc: "Mit 9 Tischen der grösste PPL-Standort der Schweiz. Immer freie Kapazität — auch spontan.",
      },
      {
        icon: "lock-open",
        title: "QR Self-Check-in",
        desc: "Buchung abschliessen, QR-Code per E-Mail erhalten, Tür öffnen. Kein Personal nötig, kein Warten.",
      },
    ],
    // Glattbrugg nutzt Eversports bis das eigene QR-Zutritts-System steht.
    // Danach: bookingSystem auf "planyo" wechseln und planyo.table ausfüllen.
    bookingSystem: "eversports",
    planyo: {
      table:    "", // TODO: erst nach QR-System-Launch
      openGame: process.env.PLANYO_OG_GLATTBRUGG      || "",
      private:  process.env.PLANYO_PRIVATE_GLATTBRUGG || "",
      event:    process.env.PLANYO_EVENT_GLATTBRUGG   || "",
    },
    eversports: {
      // Platzbuchungswidget: Settings → Platzbuchungswidget → "Link zum Widget"
      widgetUrl:  "https://www.eversports.ch/widget/w/5a5zxf",
      bookingUrl: "https://www.eversports.ch/widget/w/5a5zxf",
    },
  },
  {
    slug: "basel",
    name: "Basel",
    city: "Basel",
    address: "Clarastrasse 2, 4058 Basel",
    mapsUrl: "https://maps.google.com/?q=Clarastrasse+2,+4058+Basel",
    tables: 5,
    tag: null,
    openDays: [5, 6], // Fr–Sa
    hours: [
      { day: "Fr – Sa", time: "18:00 – 22:00" },
    ],
    description:
      "Ping Pong trifft Basel-Nightlife. 5 Tische im AVA Club am Claraplatz, Apéro, frische Pinsas und coole Drinks. Teamevents für 10–200 Personen möglich.",
    features: ["5 Ping Pong Tische", "Rundlauftisch gratis", "Bar & Food", "Teamevents bis 200 Personen"],
    photo: "/assets/loc-basel.jpg",
    specials: [
      {
        icon: "tools-kitchen-2",
        title: "Pinsas & Food",
        desc: "Frische Pinsas und Apéro direkt vor Ort. Perfekt für lange Spielabende oder Events mit Catering.",
      },
      {
        icon: "users",
        title: "Events bis 200 Personen",
        desc: "Grösster Event-Standort der PPL. Grosszügige Fläche im Moon Club — für Firmen, Verbände und Grossgruppen.",
        cta: { label: "Event anfragen", href: "/events" },
      },
      {
        icon: "refresh",
        title: "Rundlauftisch gratis",
        desc: "Ein dedizierter Rundlauftisch steht kostenlos zur Verfügung — spontan spielen, keine Buchung nötig.",
      },
    ],
    bookingSystem: "planyo",
    planyo: {
      table:    process.env.PLANYO_TABLE_BASEL   || "", // TODO: Resource in Planyo anlegen
      openGame: process.env.PLANYO_OG_BASEL      || "",
      private:  process.env.PLANYO_PRIVATE_BASEL || "",
      event:    process.env.PLANYO_EVENT_BASEL   || "",
    },
  },
  {
    slug: "luzern",
    name: "Luzern",
    city: "Luzern",
    address: "Industriestrasse 9, 6010 Kriens",
    mapsUrl: "https://maps.google.com/?q=Industriestrasse+9,+6010+Kriens",
    tables: 6,
    beerPongTables: 1,
    tag: null,
    openDays: [4, 5, 6], // Do–Sa
    hours: [
      { day: "Do", time: "18:00 – 22:00" },
      { day: "Fr – Sa", time: "18:00 – 22:00" },
    ],
    description:
      "Ping Pong Lounge Luzern — 6 Premium-Tische und 1 Beer Pong Tisch in Kriens. Teamevents für 10–200 Personen, direkt in der Zentralschweiz.",
    features: ["6 Ping Pong Tische", "1 Beer Pong Tisch", "Bar & Drinks", "Teamevents bis 200 Personen"],
    photo: "/assets/loc-luzern.jpg",
    specials: [
      {
        icon: "ping-pong",
        title: "Beer Pong",
        desc: "1 Beer Pong Tisch inklusive — kombiniere Ping Pong-Abende mit klassischem Beer Pong.",
      },
      {
        icon: "users",
        title: "Events bis 200 Personen",
        desc: "Grösster Zentralschweizer Event-Standort. Teambuilding, Firmenfeier oder Vereinsanlass — wir planen alles.",
        cta: { label: "Event anfragen", href: "/events" },
      },
      {
        icon: "map-pin",
        title: "Zentralschweiz Hub",
        desc: "Gut erreichbar aus Luzern, Zug, Nidwalden und dem ganzen Mittelland.",
      },
    ],
    bookingSystem: "planyo",
    planyo: {
      table:    "229327",                          // Ping Pong Kriens/Luzern
      openGame: process.env.PLANYO_OG_LUZERN      || "",
      private:  process.env.PLANYO_PRIVATE_LUZERN || "",
      event:    process.env.PLANYO_EVENT_LUZERN   || "",
    },
  },
  {
    slug: "st-gallen",
    name: "St. Gallen",
    city: "St. Gallen",
    address: "St. Josefenstrasse 58, 9000 St. Gallen",
    mapsUrl: "https://maps.google.com/?q=St.+Josefenstrasse+58,+9000+St.+Gallen",
    tables: 4,
    tag: null,
    openDays: [5, 6], // Fr–Sa
    hours: [
      { day: "Fr – Sa", time: "18:00 – 22:00" },
    ],
    description:
      "Ping Pong Lounge St. Gallen im Point Padel Schiltacker — 4 Tische, Drinks und gute Stimmung in der Ostschweiz. Direkt an der Schiltackerstrasse, kostenlose Parkplätze vorhanden. Teamevents auf Anfrage.",
    features: ["4 Ping Pong Tische", "Bar & Drinks", "Teamevents auf Anfrage"],
    photo: "/assets/loc-stgallen.jpg",
    specials: [
      {
        icon: "credit-card",
        title: "Alle Zahlungsarten",
        desc: "TWINT, Kreditkarte, Debitkarte — alle gängigen Schweizer Zahlungsmethoden akzeptiert.",
      },
      {
        icon: "users",
        title: "Teamevents Ostschweiz",
        desc: "Der einzige PPL-Standort in der Ostschweiz — ideal für Firmen und Teams aus St. Gallen, Thurgau und Vorarlberg.",
        cta: { label: "Event anfragen", href: "/events" },
      },
    ],
    // St. Gallen: Planyo mit TWINT via Datatrans.
    // Konfiguration: Planyo Admin → Site Settings → Online Payments → Datatrans
    bookingSystem: "planyo",
    planyo: {
      table:    process.env.PLANYO_TABLE_STGALLEN   || "", // TODO: Resource in Planyo anlegen
      openGame: process.env.PLANYO_OG_STGALLEN      || "",
      private:  process.env.PLANYO_PRIVATE_STGALLEN || "",
      event:    process.env.PLANYO_EVENT_STGALLEN   || "",
    },
  },
];

export function getLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}
