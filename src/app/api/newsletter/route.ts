import { NextRequest, NextResponse } from "next/server";

// Newsletter-Anmeldung via Resend.
// Setup:
//   1. resend.com Account erstellen
//   2. Domain pingponglounge.ch verifizieren
//   3. API Key in .env.local: RESEND_API_KEY=re_...
//   4. Audience erstellen und ID in .env.local: RESEND_AUDIENCE_ID=...

const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const RESEND_AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID || "";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Ungültige E-Mail-Adresse" }, { status: 400 });
    }

    // Wenn Resend noch nicht konfiguriert: E-Mail trotzdem "annehmen" (Dev-Modus)
    if (!RESEND_API_KEY || !RESEND_AUDIENCE_ID) {
      console.log(`[Newsletter] Dev-Modus: ${email} würde angemeldet werden`);
      return NextResponse.json({ ok: true, dev: true });
    }

    // Resend Contacts API — fügt E-Mail zur Audience hinzu
    const res = await fetch(
      `https://api.resend.com/audiences/${RESEND_AUDIENCE_ID}/contacts`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          email,
          unsubscribed: false,
        }),
      }
    );

    if (!res.ok) {
      const err = await res.json();
      // Bereits angemeldet ist kein Fehler
      if (err?.name === "validation_error" && err?.message?.includes("already exists")) {
        return NextResponse.json({ ok: true, already: true });
      }
      return NextResponse.json({ error: "Anmeldung fehlgeschlagen" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server-Fehler" }, { status: 500 });
  }
}
