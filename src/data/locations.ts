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
      "Ping Pong trifft Basel-Nightlife. 5 Tische im Moon Club, Apéro, frische Pinsas und coole Drinks. Teamevents für 10–200 Personen möglich.",
    features: ["5 Ping Pong Tische", "Rundlauftisch gratis", "Bar & Food", "Teamevents bis 200 Personen"],
    photo: "/assets/loc-basel.jpg",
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
    address: "St. Gallen",
    mapsUrl: "https://maps.google.com/?q=St.+Gallen",
    tables: 4,
    tag: null,
    openDays: [5, 6], // Fr–Sa
    hours: [
      { day: "Fr – Sa", time: "18:00 – 22:00" },
    ],
    description:
      "Ping Pong Lounge St. Gallen — Tischtennis, Drinks und gute Stimmung in der Ostschweiz. Teamevents auf Anfrage.",
    features: ["4 Ping Pong Tische", "Bar & Drinks", "Teamevents auf Anfrage"],
    photo: "/assets/loc-stgallen.jpg",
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
