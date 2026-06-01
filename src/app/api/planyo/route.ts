import { NextRequest, NextResponse } from "next/server";

// API Key wird serverseitig verwendet — nie im Browser sichtbar
const PLANYO_API_KEY =
  process.env.PLANYO_API_KEY ||
  "93a3f26ac47f03496eb5ea910fd34dbff95028b819737c7e1b0db757a65470";

const PLANYO_BASE = "https://www.planyo.com/rest/";

// ── Hilfsfunktionen für Open Game Sessions ───────────────────────────────────

function pad(n: number) { return String(n).padStart(2, "0"); }

function parseHour(t: string | number): number {
  if (!t) return -1;
  if (/^\d+$/.test(String(t))) return new Date(Number(t) * 1000).getHours();
  return parseInt(String(t).split(" ")[1]?.split(":")[0] || "-1");
}

// Gibt die nächsten `count` Termine für einen bestimmten Wochentag zurück
// dow: 0=So, 1=Mo, 2=Di, 3=Mi, 4=Do, 5=Fr, 6=Sa
function getNextSessions(count: number, dow: number, startHour: number, endHour: number) {
  const results = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (results.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === dow) {
      const date = d.toISOString().split("T")[0];
      results.push({
        date,
        startHour,
        endHour,
        startTime: `${date} ${pad(startHour)}:00`,
        endTime:   `${date} ${pad(endHour)}:00`,
        label: d.toLocaleDateString("de-CH", { weekday: "long", day: "numeric", month: "long" }),
      });
    }
  }
  return results;
}

async function planyo(method: string, params: Record<string, string>) {
  const url = new URL(PLANYO_BASE);
  url.searchParams.set("method", method);
  url.searchParams.set("api_key", PLANYO_API_KEY);
  url.searchParams.set("lang", "de");
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);

  const res = await fetch(url.toString(), { next: { revalidate: 0 } });
  if (!res.ok) throw new Error(`Planyo HTTP ${res.status}`);
  return res.json();
}

// ── GET /api/planyo?method=...&resource_id=...&date=YYYY-MM-DD ──────────────
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const method = sp.get("method");
  const resourceId = sp.get("resource_id") || "142166";
  const date = sp.get("date"); // YYYY-MM-DD

  try {
    // ── Verfügbare Zeitslots für ein Datum ──────────────────────────────────
    if (method === "get_slots") {
      if (!date) return NextResponse.json({ error: "date required" }, { status: 400 });

      const HOURS = [17, 18, 19, 20, 21, 22];

      // Alle bestehenden Buchungen für den Tag laden
      // start_time / end_time als YYYY-MM-DD für den ganzen Tag
      let bookedHours: number[] = [];
      try {
        const reservations = await planyo("list_reservations", {
          resource_id: resourceId,
          start_date:  date,
          end_date:    date,
          status:      "1", // confirmed only
        });

        // Gebuchte Stunden aus den Reservierungen extrahieren
        const items: Record<string, { start_time: string; end_time: string }> =
          reservations?.data?.reservations || {};

        for (const res of Object.values(items)) {
          if (!res.start_time) continue;
          // start_time ist "YYYY-MM-DD HH:MM" oder Unix timestamp
          let startHour: number;
          if (/^\d+$/.test(String(res.start_time))) {
            // Unix timestamp
            startHour = new Date(Number(res.start_time) * 1000).getHours();
          } else {
            // "YYYY-MM-DD HH:MM"
            startHour = parseInt(String(res.start_time).split(" ")[1]?.split(":")[0] || "0");
          }
          if (startHour >= 17 && startHour <= 22) bookedHours.push(startHour);
        }
      } catch {
        // Bei Fehler: alle Slots verfügbar anzeigen
        bookedHours = [];
      }

      const slots = HOURS.map(h => ({
        hour: h,
        start: `${date} ${String(h).padStart(2, "0")}:00`,
        end:   `${date} ${String(h + 1).padStart(2, "0")}:00`,
        available: !bookedHours.includes(h),
      }));

      return NextResponse.json({ slots, debug_booked: bookedHours });
    }

    // ── Debug: rohe Planyo Antwort sehen ───────────────────────────────────
    if (method === "debug") {
      if (!date) return NextResponse.json({ error: "date required" }, { status: 400 });
      function toUnix(dateStr: string, hour: number): string {
        const d = new Date(`${dateStr}T${String(hour).padStart(2, "0")}:00:00`);
        return String(Math.floor(d.getTime() / 1000));
      }
      const startTs = toUnix(date, 17);
      const endTs   = toUnix(date, 18);
      const raw = await planyo("is_resource_available", {
        resource_id: resourceId,
        start_time:  startTs,
        end_time:    endTs,
        quantity:    "1",
      });
      const rawText = await planyo("get_resource_info", { resource_id: resourceId });
      return NextResponse.json({ is_resource_available: raw, resource_info: rawText, startTs, endTs });
    }

    // ── Ressource-Infos ─────────────────────────────────────────────────────
    if (method === "resource_info") {
      const r = await planyo("get_resource_info", { resource_id: resourceId });
      return NextResponse.json(r);
    }

    // ── Preis berechnen ─────────────────────────────────────────────────────
    if (method === "price") {
      const start = sp.get("start") || "";
      const end   = sp.get("end")   || "";
      const r = await planyo("get_rental_price", {
        resource_id: resourceId,
        start_time:  start,
        end_time:    end,
        quantity:    "1",
      });
      return NextResponse.json(r);
    }

    // ── Standort-Kalender: alle Events eines Standorts für einen Monat ─────
    // GET /api/planyo?method=location_calendar&slug=oerlikon&year=2026&month=6
    // Gibt pro Tag zurück welche Event-Typen stattfinden.
    if (method === "location_calendar") {
      const slug  = sp.get("slug") || "";
      const year  = parseInt(sp.get("year")  || String(new Date().getFullYear()));
      const month = parseInt(sp.get("month") || String(new Date().getMonth() + 1));

      // locations.ts dynamisch importieren (server-only)
      const { getLocation } = await import("@/data/locations");
      const loc = getLocation(slug);
      if (!loc) return NextResponse.json({ error: "Location not found" }, { status: 404 });

      // Monatsbereich
      const from = `${year}-${String(month).padStart(2, "0")}-01`;
      const lastDay = new Date(year, month, 0).getDate();
      const to   = `${year}-${String(month).padStart(2, "0")}-${lastDay}`;

      // Alle konfigurierten Resource-IDs mit ihren Typen
      const resources: { id: string; type: "open-game" | "private" | "event" }[] = [];
      if (loc.planyo.openGame) resources.push({ id: loc.planyo.openGame, type: "open-game" });
      if (loc.planyo.private)  resources.push({ id: loc.planyo.private,  type: "private"   });
      if (loc.planyo.event)    resources.push({ id: loc.planyo.event,    type: "event"     });

      // Für jede Resource Reservierungen laden und Tage mappen
      const dayEvents: Record<string, Set<string>> = {};

      await Promise.all(resources.map(async (r) => {
        try {
          const res = await planyo("list_reservations", {
            resource_id: r.id,
            start_date:  from,
            end_date:    to,
            status:      "1",
          });
          const items: Record<string, { start_time: string }> =
            res?.data?.reservations || {};
          for (const item of Object.values(items)) {
            if (!item.start_time) continue;
            let dateStr: string;
            if (/^\d+$/.test(String(item.start_time))) {
              dateStr = new Date(Number(item.start_time) * 1000)
                .toISOString().split("T")[0];
            } else {
              dateStr = String(item.start_time).split(" ")[0];
            }
            if (!dayEvents[dateStr]) dayEvents[dateStr] = new Set();
            dayEvents[dateStr].add(r.type);
          }
        } catch { /* Fehler für diese Resource überspringen */ }
      }));

      // Set → Array für JSON-Serialisierung
      const days: Record<string, string[]> = {};
      for (const [date, types] of Object.entries(dayEvents)) {
        days[date] = Array.from(types);
      }

      return NextResponse.json({
        days,
        openDays: loc.openDays,   // Wochentage an denen geöffnet (0=So..6=Sa)
        location: { name: loc.name, slug: loc.slug },
      });
    }

    // ── Open Game Sessions (shared resource) ───────────────────────────────
    // Resource muss in Planyo mit Sharing: "Always possible" konfiguriert sein.
    // Erstelle in Planyo eine neue Resource "Open Game – Oerlikon" etc.,
    // setze max_quantity (z.B. 12) und trage die Resource-ID als
    // PLANYO_OG_OERLIKON_ID in deinen .env ein.
    if (method === "open_game_sessions") {
      const ogResourceId = sp.get("resource_id")
        || process.env.PLANYO_OG_OERLIKON_ID
        || resourceId; // Fallback auf Standard-Resource

      // Session-Schedule: Mittwochs 18–20 Uhr, nächste 4 Termine
      const sessions = getNextSessions(4, 3, 18, 20); // DOW 3 = Mittwoch

      // Kapazität aus Planyo laden
      let maxPlayers = 12;
      try {
        const info = await planyo("get_resource_info", { resource_id: ogResourceId });
        const qty = parseInt(info?.data?.quantity || "0");
        if (qty > 0) maxPlayers = qty;
      } catch { /* Fallback auf 12 */ }

      // Für jede Session aktuelle Buchungen zählen
      const result = await Promise.all(sessions.map(async (s) => {
        let booked = 0;
        try {
          const res = await planyo("list_reservations", {
            resource_id: ogResourceId,
            start_date:  s.date,
            end_date:    s.date,
            status:      "1",
          });
          const items: Record<string, { start_time: string; quantity?: string }> =
            res?.data?.reservations || {};
          for (const r of Object.values(items)) {
            const h = parseHour(r.start_time);
            if (h === s.startHour) booked += parseInt(r.quantity || "1");
          }
        } catch { /* Bei Fehler: 0 Buchungen annehmen */ }
        return {
          ...s,
          resourceId: ogResourceId,
          maxPlayers,
          booked,
          spotsLeft: Math.max(0, maxPlayers - booked),
        };
      }));

      return NextResponse.json({ sessions: result });
    }

    return NextResponse.json({ error: "Unknown method" }, { status: 400 });
  } catch (e) {
    console.error("Planyo GET error", e);
    return NextResponse.json({ error: "Planyo API Fehler" }, { status: 500 });
  }
}

// ── POST /api/planyo  body: { method, ...params } ────────────────────────────
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { method, ...params } = body;

  try {
    // ── Buchung erstellen ───────────────────────────────────────────────────
    if (method === "make_reservation") {
      const required = ["start_time", "end_time", "first_name", "last_name", "email"];
      for (const f of required) {
        if (!params[f]) return NextResponse.json({ error: `${f} required` }, { status: 400 });
      }
      const r = await planyo("make_reservation", {
        resource_id: params.resource_id || "142166",
        start_time:  params.start_time,
        end_time:    params.end_time,
        first_name:  params.first_name,
        last_name:   params.last_name,
        email:       params.email,
        mobile_phone: params.phone || "",
        quantity:    "1",
        comments:    params.comments || "",
      });
      return NextResponse.json(r);
    }

    return NextResponse.json({ error: "Unknown method" }, { status: 400 });
  } catch (e) {
    console.error("Planyo POST error", e);
    return NextResponse.json({ error: "Planyo API Fehler" }, { status: 500 });
  }
}
