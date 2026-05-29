import { NextRequest, NextResponse } from "next/server";

// API Key wird serverseitig verwendet — nie im Browser sichtbar
const PLANYO_API_KEY =
  process.env.PLANYO_API_KEY ||
  "93a3f26ac47f03496eb5ea910fd34dbff95028b819737c7e1b0db757a65470";

const PLANYO_BASE = "https://www.planyo.com/rest/";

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

      // PPL Öffnungszeiten: 17–23 Uhr, Slots à 1 Stunde
      const HOURS = [17, 18, 19, 20, 21, 22];

      // Unix Timestamps (Planyo erwartet Sekunden)
      function toUnix(dateStr: string, hour: number): string {
        const d = new Date(`${dateStr}T${String(hour).padStart(2, "0")}:00:00`);
        return String(Math.floor(d.getTime() / 1000));
      }

      const slots = await Promise.all(
        HOURS.map(async (h) => {
          const startLabel = `${date} ${String(h).padStart(2, "0")}:00`;
          const endLabel   = `${date} ${String(h + 1).padStart(2, "0")}:00`;
          const startTs    = toUnix(date, h);
          const endTs      = toUnix(date, h + 1);
          try {
            const r = await planyo("is_resource_available", {
              resource_id: resourceId,
              start_time:  startTs,
              end_time:    endTs,
              quantity:    "1",
            });
            // Debug: log raw response
            console.log(`Slot ${h}:00 →`, JSON.stringify(r));

            // Planyo gibt response_code 0 = OK zurück
            // is_available kann true, "true", 1, "1" sein
            const ia = r?.data?.is_available;
            const available =
              ia === true || ia === "true" || ia === 1 || ia === "1" ||
              (r?.response_code === 0 && ia !== false && ia !== "false" && ia !== 0 && ia !== "0");

            return { hour: h, start: startLabel, end: endLabel, available };
          } catch {
            return { hour: h, start: startLabel, end: endLabel, available: false };
          }
        })
      );
      return NextResponse.json({ slots });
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
