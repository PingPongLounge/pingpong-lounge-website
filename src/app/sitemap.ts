import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://pingponglounge.ch", changeFrequency: "weekly", priority: 1 },
    { url: "https://pingponglounge.ch/buchen", changeFrequency: "monthly", priority: 0.9 },
    { url: "https://pingponglounge.ch/open-game", changeFrequency: "weekly", priority: 0.9 },
    { url: "https://pingponglounge.ch/liga", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://pingponglounge.ch/events", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://pingponglounge.ch/locations", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://pingponglounge.ch/locations/oerlikon", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://pingponglounge.ch/locations/langstrasse", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://pingponglounge.ch/locations/glattbrugg", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://pingponglounge.ch/locations/basel", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://pingponglounge.ch/locations/luzern", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://pingponglounge.ch/locations/st-gallen", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://pingponglounge.ch/kontakt", changeFrequency: "yearly", priority: 0.5 },
  ];
}
