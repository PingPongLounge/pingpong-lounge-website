import type { Metadata } from "next";
import { League_Spartan, Inter } from "next/font/google";
import "./globals.css";

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-league-spartan",
  weight: ["300", "400", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pingponglounge.ch"),
  title: {
    default: "Ping Pong Lounge — Tisch buchen, Liga & Events in der Schweiz",
    template: "%s | Ping Pong Lounge",
  },
  description:
    "Ping Pong Lounge: Tischtennis spielen in Zürich, Basel, Luzern und St. Gallen. Tisch buchen, Liga spielen, Firmenevent buchen. 6 Standorte, Online-Buchung.",
  keywords: ["Ping Pong Zürich", "Tischtennis Zürich", "Ping Pong buchen", "Tisch mieten Zürich", "Liga Tischtennis Schweiz", "Firmenevent Zürich"],
  openGraph: {
    title: "Ping Pong Lounge",
    description: "Ping Pong. Drinks. Community. 6 Standorte in der Schweiz.",
    url: "https://pingponglounge.ch",
    siteName: "Ping Pong Lounge",
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ping Pong Lounge",
    description: "Ping Pong. Drinks. Community. 6 Standorte in der Schweiz.",
  },
  alternates: { canonical: "https://pingponglounge.ch" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${leagueSpartan.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ink text-cream antialiased">
        {children}
      </body>
    </html>
  );
}
