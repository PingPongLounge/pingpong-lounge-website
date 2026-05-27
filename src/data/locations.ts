export type Location = {
  slug: string;
  name: string;
  city: string;
  address: string;
  mapsUrl: string;
  tables: number;
  beerPongTables?: number;
  tag?: string | null;
  hours: { day: string; time: string }[];
  description: string;
  features: string[];
  photo: string;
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
  },
  {
    slug: "glattbrugg",
    name: "Glattbrugg",
    city: "Zürich",
    address: "Sägereistrasse 21, 8152 Opfikon",
    mapsUrl: "https://maps.google.com/?q=Sägereistrasse+21,+8152+Opfikon",
    tables: 9,
    tag: "24/7",
    hours: [
      { day: "Mo – So", time: "00:00 – 24:00" },
    ],
    description:
      "Der erste 24/7 Standort der Ping Pong Lounge — jederzeit spielen, ganz ohne feste Öffnungszeiten. Self-Check-in per QR-Code nach Buchung. 1 Minute Fussweg vom Bahnhof Glattbrugg.",
    features: ["9 Ping Pong Tische", "24/7 geöffnet", "QR Self-Check-in", "1 Min vom Bahnhof", "Parkplätze vorhanden"],
    photo: "/assets/loc-glattbrugg.jpg",
  },
  {
    slug: "basel",
    name: "Basel",
    city: "Basel",
    address: "Clarastrasse 2, 4058 Basel",
    mapsUrl: "https://maps.google.com/?q=Clarastrasse+2,+4058+Basel",
    tables: 5,
    tag: null,
    hours: [
      { day: "Fr – Sa", time: "18:00 – 22:00" },
    ],
    description:
      "Ping Pong trifft Basel-Nightlife. 5 Tische im Moon Club, Apéro, frische Pinsas und coole Drinks. Teamevents für 10–200 Personen möglich.",
    features: ["5 Ping Pong Tische", "Rundlauftisch gratis", "Bar & Food", "Teamevents bis 200 Personen"],
    photo: "/assets/loc-basel.jpg",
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
    hours: [
      { day: "Do", time: "18:00 – 22:00" },
      { day: "Fr – Sa", time: "18:00 – 22:00" },
    ],
    description:
      "Ping Pong Lounge Luzern — 6 Premium-Tische und 1 Beer Pong Tisch in Kriens. Teamevents für 10–200 Personen, direkt in der Zentralschweiz.",
    features: ["6 Ping Pong Tische", "1 Beer Pong Tisch", "Bar & Drinks", "Teamevents bis 200 Personen"],
    photo: "/assets/loc-luzern.jpg",
  },
  {
    slug: "st-gallen",
    name: "St. Gallen",
    city: "St. Gallen",
    address: "St. Gallen",
    mapsUrl: "https://maps.google.com/?q=St.+Gallen",
    tables: 4,
    tag: null,
    hours: [
      { day: "Fr – Sa", time: "18:00 – 22:00" },
    ],
    description:
      "Ping Pong Lounge St. Gallen — Tischtennis, Drinks und gute Stimmung in der Ostschweiz. Teamevents auf Anfrage.",
    features: ["4 Ping Pong Tische", "Bar & Drinks", "Teamevents auf Anfrage"],
    photo: "/assets/loc-stgallen.jpg",
  },
];

export function getLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}
