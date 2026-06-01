import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Firmenevent & Geburtstag — Ping Pong Lounge Events Zürich",
  description:
    "Team-Events, Firmenfeiern und Geburtstage mit Ping Pong, Drinks & Food. Pakete ab CHF 38/Person — 6 Standorte in der Schweiz. Jetzt anfragen.",
  alternates: { canonical: "https://pingponglounge.ch/events" },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
