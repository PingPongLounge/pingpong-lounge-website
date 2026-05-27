import type { Metadata } from "next";
import { League_Spartan, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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
  title: "Ping Pong Lounge — Tisch buchen, Liga & Events in der Schweiz",
  description:
    "Ping Pong Lounge: Premium Tischtennis in 6 Standorten in der Schweiz. Tische mieten, Liga spielen, Firmenevent buchen. Zürich, Basel, Luzern, St. Gallen.",
  keywords: "Ping Pong, Tischtennis, Zürich, Basel, Luzern, St. Gallen, Buchen, Liga, Firmenevent",
  openGraph: {
    title: "Ping Pong Lounge",
    description: "Ping Pong. Drinks. Community. 6 Standorte in der Schweiz.",
    url: "https://pingponglounge.ch",
    siteName: "Ping Pong Lounge",
    locale: "de_CH",
    type: "website",
  },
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
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
