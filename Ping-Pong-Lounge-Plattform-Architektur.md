# Ping Pong Lounge — Plattform-Architektur & Produkt-Blueprint

**Version:** 1.0 · **Datum:** 25.05.2026 · **Status:** Architektur-Entwurf (vor Implementierung)
**Autor-Rollen:** Senior Product Architect · Senior UX Designer · Startup CTO
**Adressaten:** Founder / Product Owner, künftiges Dev-Team, technische Entscheidungsfindung (sekundär: Investoren/Partner)

---

## 0. Executive Summary

Die Ping Pong Lounge soll von einer Venue-Website zu einer **modularen Sports-, Community-, Booking- und Event-Plattform** mit mehreren Standorten und späterem App-Ökosystem werden. Dieses Dokument definiert die Produkt- und Technikarchitektur **vor** der Implementierung, mit einem klaren Ziel: **schnell live gehen, ohne in 12–18 Monaten einen Rebuild zu erzwingen.**

Die zentrale strategische Leitidee lautet **„Own the spine, rent the muscle"**:

> Wir bauen einen schlanken, aber sauberen **eigenen Kern** (Identity, Kundendaten, Domänenlogik für Booking/Liga/Turniere/Events, eine einheitliche Booking-API). Alles Undifferenzierte (Payments, Auth-Infrastruktur, Hosting, E-Mail) **mieten** wir als Managed Service. Drittsysteme — inklusive **Ocio** — binden wir nur **hinter Adaptern** (Anti-Corruption Layer) an, damit sie jederzeit austauschbar bleiben.

Das löst den scheinbaren Widerspruch zwischen „schnell live" und „kein Rebuild": Geschwindigkeit kommt daher, dass wir **keine undifferenzierte Infrastruktur selbst bauen** — nicht daher, dass wir unser Kern-Produkt (die Buchungs-, Liga- und Event-Logik = unser eigentliches IP) an einen Drittanbieter auslagern.

**Kernempfehlung in einem Satz:** Custom Booking-Core auf Managed-Building-Blocks (PostgreSQL, Stripe inkl. TWINT, Managed Auth, Next.js/PWA), als **Modular Monolith** in TypeScript — **kein** Launch-Abhängigkeit von Ocio (pre-launch Vendor), aber integration-ready für Ocio als spätere Distributions-/Community-Schicht.

### Die wichtigsten Entscheidungen auf einen Blick

| Thema | Empfehlung | Warum |
|---|---|---|
| Build vs. Buy | **Hybrid:** Custom Core + Managed Services; Ocio später als Channel | Schnell live durch Managed Infra, ohne Lock-in beim Kern-IP |
| Backend-Stil | **Modular Monolith** (NestJS / TS), keine Microservices zum Start | Schnell baubar, klare Modulgrenzen, später extrahierbar |
| Datenbank | **PostgreSQL** (managed, EU/CH-Hosting) + Redis | Transaktionssicheres Booking, revDSG/GDPR-Datenresidenz |
| Frontend | **Next.js + TypeScript + Tailwind, PWA-first** | Mobile-first, SEO für Discovery, App-Feeling ohne Native-Build |
| Payments | **Stripe inkl. TWINT** (alternativ Datatrans/Payrexx) | CH-Markt braucht TWINT; PCI ausgelagert |
| Buchungs-Concurrency | **Postgres Exclusion Constraint + Redis-Holds** | Verhindert Doppelbuchungen auf DB-Ebene |
| Ocio | **Optionaler Adapter**, keine Launch-Abhängigkeit | Pre-launch Vendor; Ocio ≠ Betriebs-Booking-Engine |

---

## Leitprinzipien (gelten für alle folgenden Kapitel)

1. **Modularität vor Features.** Jede Domäne (Booking, Liga, Turnier, Event, Identity, Payment, Access) ist ein klar abgegrenztes Modul mit eigener Schnittstelle. Module kommunizieren über definierte Contracts, nicht über gemeinsame DB-Tabellen quer durch die Domänen.
2. **API-first.** Web, künftige Native-App und Drittsysteme konsumieren dieselbe API. Die UI ist nur ein Client.
3. **Datenhoheit.** Kunden-, Buchungs- und Spieldaten gehören uns und liegen in unserer DB. Drittanbieter erhalten nur, was sie brauchen.
4. **Austauschbarkeit (Anti-Corruption Layer).** Payment-Provider, Access-Hardware, Ocio etc. werden über Adapter gekapselt. Ein Wechsel betrifft nie den Domänenkern.
5. **Mobile-first & Conversion-first.** Der Buchungs-Flow ist das umsatzkritische Herzstück und wird zuerst für Mobile optimiert.
6. **Security & Compliance by design.** revDSG (CH) + GDPR, PCI-Auslagerung, signierte QR-Tokens, RBAC — von Tag 1, nicht nachgelagert.
7. **Phasen-Disziplin.** Liga, Turnier-Brackets und Community können das Projekt aufblähen. Strikte MVP-Abgrenzung schützt den Launch.

---

## 1. Komplette Sitemap

Die Sitemap trennt drei Ebenen: **Public** (Marketing/Discovery, SEO-relevant, ohne Login), **App** (eingeloggter Bereich, transaktional), und **Admin** (Backoffice). Diese Trennung ist architektonisch wichtig — Public-Seiten sind statisch/SSR und gecached, App-Seiten sind dynamisch und authentifiziert.

### 1.1 Public / Marketing (SSR, SEO, ohne Login)

```
/
├── /buchen ............................ Booking-Hub (Einstieg in alle Buchungsarten)
│   ├── /buchen/tisch .................. Tisch buchen (Single & Multi-Table)
│   ├── /buchen/open-play ............... Open Play (Drop-in / Capacity-Sessions)
│   └── /buchen/training ............... Training buchen (Coach + Tisch)
│
├── /liga .............................. Liga-Übersicht
│   ├── /liga/rankings ................. Rankings / Tabelle
│   ├── /liga/spieltage ............... Spieltage (Kalender)
│   ├── /liga/resultate ............... Resultate
│   └── /liga/beitreten ............... Liga beitreten (Onboarding/Anmeldung)
│
├── /turniere .......................... Turnier-Übersicht
│   ├── /turniere/singles-night ....... Singles Night
│   ├── /turniere/cups ................. Cups
│   ├── /turniere/fun .................. Fun Tournaments
│   ├── /turniere/anmeldung ............ Anmeldung (Signup-Flow)
│   └── /turniere/resultate ........... Resultate / Brackets
│
├── /events ............................ Event-Übersicht (B2B / Gruppen)
│   ├── /events/team-events ........... Team Events
│   ├── /events/firmenfeiern .......... Firmenfeiern
│   ├── /events/drink-eat-play ........ Drink Eat Play
│   ├── /events/packages .............. Packages (mit automatischem Pricing)
│   └── /events/anfrage ............... Anfrageformular (Lead-Capture + Preis-Estimate)
│
├── /locations ......................... Standort-Übersicht (Map/Liste)
│   └── /locations/[slug] ............. Standort-Detail (Öffnungszeiten, Tische, QR-Info, Buchen-CTA)
│
├── /preise ............................ Preise & Mitgliedschaften (optional Phase 2)
├── /ueber-uns / /about
├── /kontakt
├── /faq
├── /agb · /datenschutz · /impressum ... Legal (revDSG/GDPR-Pflicht)
└── /blog (optional, SEO)
```

### 1.2 App / Authentifiziert (eingeloggte Nutzer)

```
/app
├── /app/dashboard ..................... Persönliches Dashboard (nächste Buchungen, Liga-Stand)
├── /app/buchungen ..................... Meine Buchungen (kommende / vergangene, Stornierung)
│   └── /app/buchungen/[id] ........... Buchungsdetail + QR-Pass / Access-Code
├── /app/profil ........................ Profil, Spielerdaten, Rating
│   ├── /app/profil/einstellungen ..... Account, Sprache, Notifications
│   ├── /app/profil/zahlungsmittel .... Gespeicherte Payment-Methoden (Stripe)
│   └── /app/profil/datenschutz ....... Consent, Daten-Export, Löschung (GDPR/revDSG)
├── /app/liga .......................... Meine Liga (Team, Spiele, Resultate eintragen)
├── /app/turniere ...................... Meine Turniere (Anmeldungen, Bracket-Stand)
├── /app/wallet ........................ Guthaben / Credits / Pakete (Phase 2)
└── /app/community ..................... Spieler finden, Gruppen (Phase 2/3, Ocio-Hook)
```

### 1.3 Checkout / Transaktions-Flow (eigener, fokussierter Funnel)

```
/checkout
├── /checkout/warenkorb ............... Übersicht (Tisch/Session/Add-ons)
├── /checkout/login ................... Login ODER Gast-Checkout (Conversion!)
├── /checkout/zahlung ................. Stripe (Karte / TWINT / Apple/Google Pay)
└── /checkout/bestaetigung ........... Confirmation + QR-Pass + E-Mail
```

### 1.4 Admin / Backoffice

```
/admin
├── /admin/uebersicht ................. Heute: Auslastung, Umsatz, offene Aufgaben
├── /admin/locations .................. Standorte, Tische/Resources, Öffnungszeiten, QR-Config
├── /admin/buchungen .................. Buchungskalender, manuelle Buchung, Refunds
├── /admin/sessions ................... Open Play & Training (Sessions, Coaches, Kapazität)
├── /admin/liga ....................... Ligen, Teams, Spieltage, Resultate, Tabelle
├── /admin/turniere ................... Turniere anlegen, Anmeldungen, Brackets, Resultate
├── /admin/events ..................... Event-Leads (Pipeline), Quotes, Packages, Pricing-Rules
├── /admin/finanzen ................... Transaktionen, Payouts, Refunds, Reports
├── /admin/kunden ..................... Spieler/Kunden, Consents, GDPR-Export/Löschung
├── /admin/access ..................... QR-Pässe, Door-Logs, Zutritts-Events
├── /admin/pricing .................... Preisregeln, Rabatte, Gutscheincodes
├── /admin/team ....................... Staff & Rollen (RBAC), location-scoped
├── /admin/einstellungen .............. Plattform-Settings, Integrationen (Ocio, Payment)
└── /admin/audit ...................... Audit-Log (sicherheits-/compliance-relevant)
```

**Architektur-Hinweis zur Sitemap:** Die drei URL-Räume (`/`, `/app`, `/admin`) sind bewusst getrennt, weil sie unterschiedliche Caching-, Auth- und Skalierungsanforderungen haben. Public ist gecached & SEO-optimiert, App ist user-scoped, Admin ist rollen-scoped und nie öffentlich indexiert.

---

## 2. User Flows

Alle Flows sind **mobile-first** und auf **minimale Schritte bis Conversion** ausgelegt. Gast-Checkout ist überall möglich; ein Account wird erst nach der ersten Buchung optional angeboten (reduziert Funnel-Abbruch).

### 2.1 Tisch buchen (Single & Multi-Table) — Conversion-kritischster Flow

```
Standort/Zeit wählen → Verfügbarkeit → Tisch(e) wählen → Dauer/Add-ons
        → Preis live → Login ODER Gast → Zahlung → Bestätigung + QR
```

Detail mit Systemlogik:

1. **Einstieg** über `/buchen/tisch` oder Standort-Detail. Nutzer wählt Standort, Datum, Zeitfenster.
2. **Verfügbarkeit** wird live berechnet (Resource-Kalender minus bestehende Buchungen/Blocks). Freie Slots/Tische werden angezeigt.
3. **Tischwahl:** 1 Tisch (Single) oder mehrere (Multi-Table, z. B. Gruppe). Bei Multi-Table prüft das System, ob die gewünschte Anzahl im selben Zeitfenster am Standort frei ist.
4. **Dauer & Add-ons** (z. B. Schläger, Getränke-Voucher) → **Preis aktualisiert sich live** (Pricing-Engine: Standort × Tageszeit × Dauer × Anzahl × Rabatte).
5. **Hold:** Beim Klick auf „Weiter zur Zahlung" wird ein **temporärer Hold** (Redis, TTL z. B. 8–10 Min.) auf die Tische gesetzt → kein anderer kann sie währenddessen buchen.
6. **Login oder Gast-Checkout** (E-Mail genügt).
7. **Zahlung** via Stripe (Karte / TWINT / Apple/Google Pay).
8. **Bestätigung:** Hold → bestätigte Buchung (DB-Transaktion mit Exclusion Constraint), QR-Pass generiert, Confirmation-E-Mail. Bei Zahlungsabbruch/Timeout wird der Hold automatisch freigegeben.

### 2.2 Open Play (Drop-in / Capacity-Session)

Open Play ist **kapazitätsbasiert** (pro Person, nicht pro Tisch): Der Nutzer kauft einen Platz in einer Session.

```
Open-Play-Sessions (Liste/Kalender) → Session wählen → Anzahl Tickets
        → Preis → Login/Gast → Zahlung → Bestätigung + QR (Personen-Ticket)
```

Logik: Jede Session hat `capacity` und `registered_count`. Anmeldung nur möglich, solange `registered_count < capacity` (mit Hold zur Vermeidung von Überbuchung). QR ist ein **Personen-Pass** (kein Tisch reserviert).

### 2.3 Training buchen

```
Training-Art wählen (1:1 / Gruppe) → Coach wählen → Slot (Coach+Tisch frei)
        → Preis → Login/Gast → Zahlung → Bestätigung + QR
```

Logik: **Coach ist eine eigene Resource.** Ein Trainingsslot ist nur buchbar, wenn Coach **und** Tisch im Zeitfenster frei sind (doppelte Verfügbarkeitsprüfung). Gruppentraining = kapazitätsbasiert wie Open Play, aber mit Coach.

### 2.4 Liga beitreten

```
/liga/beitreten → Liga/Saison wählen → Skill-Level/Format → Profil vervollständigen
        → (ggf. Gebühr zahlen) → Bestätigung → Team/Einzelspieler im System
```

Logik: Beitritt erzeugt eine `league_membership`. Falls Liga-Gebühr → Payment-Flow. Spieler erhält Startwert für Rating/Ranking. Spieltage werden im persönlichen `/app/liga` sichtbar.

### 2.5 Turnier-Anmeldung

```
Turnier wählen (Singles Night / Cup / Fun) → Format/Datum prüfen → Anmeldung
        → (Startgeld zahlen) → Platz bestätigt (Seed/Warteliste) → am Turniertag Bracket
```

Logik: `tournament_registration` mit Kapazität + optionaler **Warteliste**. Startgeld via Payment-Flow. Nach Anmeldeschluss generiert Admin (oder Auto-Seeding) das Bracket; Resultate erscheinen unter `/turniere/resultate`.

### 2.6 Event-Anfrage mit automatischem Pricing (B2B)

Dies ist ein **Lead-to-Quote-Flow**, kein sofortiger Self-Checkout (Phase 1), wird aber so gebaut, dass er später zu Instant-Booking ausgebaut werden kann.

```
Event-Typ wählen (Team/Firmenfeier/Drink-Eat-Play) → Package wählen
        → Personenzahl, Datum, Dauer, Add-ons eingeben
        → AUTOMATISCHER PREIS-ESTIMATE (live) → Anfrage absenden (Lead)
        → Admin bestätigt/justiert Quote → Kunde bestätigt → Anzahlung/Zahlung → gebucht
```

**Automatisches Event-Pricing (Logik):**
`Gesamtpreis = Package-Basispreis + (Preis pro Person × Personenzahl) + Add-ons + Zeit-/Wochentag-Zuschlag − Rabatte`. Die Regeln liegen in einer **Pricing-Engine** (datengetrieben, im Admin editierbar), nicht hardcodiert. Der Estimate ist im Frontend sofort sichtbar → starke Conversion + Erwartungssicherheit; die finale Bestätigung läuft über den Admin (Phase 1), später optional vollautomatisch.

### 2.7 QR-Access (Zutritt am Standort)

```
Buchung bestätigt → signierter QR-Pass (im App/E-Mail)
        → am Standort: QR scannen → Token-Verifikation (Standort, Zeitfenster, Status)
        → Zutritt gewährt → Access-Event geloggt
```

Logik: QR = **signierter, zeitgebundener Token** (HMAC/JWT), gebunden an Buchung + Standort + Gültigkeitsfenster. Verifikation funktioniert **offline-fähig** (Signaturprüfung ohne Live-DB), mit Anti-Replay (Einmal-/Limited-Use) und Revocation. Standorte **ohne** QR nutzen denselben Buchungs-Flow, aber mit manuellem Check-in im Admin/Staff-View (kein QR-Hardware-Zwang).

### 2.8 Gemeinsame Flow-Prinzipien

- **Ein Checkout für alles:** Tisch, Open Play, Training, Turnier-Startgeld, Liga-Gebühr nutzen denselben Payment- & Confirmation-Flow (ein Modul, viele Auslöser).
- **Hold-Pattern überall**, wo Kapazität/Resource limitiert ist (Tisch, Session, Turnierplatz).
- **Gast-Checkout** überall erlaubt; Account-Erstellung post-purchase als Soft-Prompt.
- **Notifications** (E-Mail jetzt, Push später) bei Bestätigung, Erinnerung, Stornierung.

---

## 3. Plattform-Architektur (High-Level)

Die Plattform ist als **Modular Monolith** mit klaren Domänenmodulen aufgebaut, hinter einer einheitlichen API, mit Adaptern zu allen Drittsystemen. Ein Modular Monolith ist bewusst gewählt statt Microservices: schneller zu bauen, einfacher zu betreiben (eine Deployment-Einheit), und durch saubere Modulgrenzen später ohne Rebuild in Services zerlegbar.

### 3.1 Schichten-Übersicht

```
┌─────────────────────────────────────────────────────────────────────┐
│                          CLIENTS                                       │
│   Web (Next.js / PWA)   ·   Native App (später, RN/Expo)   ·   Admin  │
└───────────────────────────────┬─────────────────────────────────────┘
                                 │  HTTPS / JSON (REST + OpenAPI, intern tRPC)
┌───────────────────────────────▼─────────────────────────────────────┐
│                     API / BFF LAYER (Auth, Rate-Limit, Validation)    │
└───────────────────────────────┬─────────────────────────────────────┘
                                 │
┌───────────────────────────────▼─────────────────────────────────────┐
│                  DOMÄNEN-MODULE (Modular Monolith)                     │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌─────────────┐  │
│ │ Identity │ │ Booking  │ │  League  │ │Tournament│ │   Events    │  │
│ │ & Access │ │  Engine  │ │          │ │          │ │ (B2B/Quote) │  │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘ └─────────────┘  │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌─────────────┐  │
│ │ Payments │ │ Pricing  │ │ Catalog  │ │  Notify  │ │  Admin/RBAC │  │
│ │ (Adapter)│ │  Engine  │ │(Locations│ │ (Adapter)│ │  & Audit    │  │
│ │          │ │          │ │ /Tables) │ │          │ │             │  │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘ └─────────────┘  │
│        ↕ Domain Events (Event Bus, intern)                            │
└───────────────────────────────┬─────────────────────────────────────┘
                                 │
┌───────────────────────────────▼─────────────────────────────────────┐
│   PERSISTENCE & INFRA                                                  │
│   PostgreSQL (primär)  ·  Redis (Cache/Holds/Queues)  ·  Object Store  │
└───────────────────────────────┬─────────────────────────────────────┘
                                 │  ANTI-CORRUPTION LAYER (Adapter)
┌───────────────────────────────▼─────────────────────────────────────┐
│   EXTERNE SYSTEME                                                      │
│   Stripe/TWINT  ·  E-Mail (Resend/Postmark)  ·  QR/Door-Hardware      │
│   ·  Ocio (später, Distribution/Community)  ·  Analytics              │
└───────────────────────────────────────────────────────────────────────┘
```

### 3.2 Die Module im Überblick

| Modul | Verantwortung | Kern-Entities |
|---|---|---|
| **Identity & Access** | User, Auth-Referenz, Rollen, Consent, GDPR-Lifecycle | users, roles, consents |
| **Catalog** | Standorte, Tische/Resources, Öffnungszeiten, QR-Config | locations, resources, schedules |
| **Booking Engine** | Verfügbarkeit, Holds, Buchungen (Tisch/Open Play/Training) | bookings, holds, sessions, registrations |
| **Pricing Engine** | Regelbasierte Preisberechnung (auch Event-Auto-Pricing) | pricing_rules, discounts, packages |
| **Payments (Adapter)** | Zahlungen, Webhooks, Refunds (Stripe/TWINT gekapselt) | payments, refunds |
| **League** | Ligen, Teams, Spieltage, Resultate, Rankings | leagues, matches, results, rankings |
| **Tournament** | Turniere, Anmeldung, Brackets, Resultate | tournaments, registrations, brackets |
| **Events (B2B)** | Lead-Capture, Quote, Packages, Event-Buchung | event_inquiries, quotes, event_bookings |
| **Access/QR** | QR-Pass-Erzeugung & -Verifikation, Door-Logs | access_passes, access_events |
| **Notify (Adapter)** | E-Mail/Push/SMS, Templates | notifications |
| **Admin/RBAC & Audit** | Backoffice-Berechtigungen, Audit-Trail | staff, role_bindings, audit_log |

### 3.3 Interne Kommunikation: Domain Events

Module sprechen **nicht** direkt in fremde Tabellen, sondern lösen **Domain Events** aus (interner Event-Bus). Beispiel beim Buchungsabschluss:

```
booking.confirmed  ──►  Access-Modul    : erzeugt QR-Pass
                   ──►  Notify-Modul    : sendet Bestätigung
                   ──►  Pricing/Finance : verbucht Umsatz
                   ──►  Analytics       : Conversion-Event
```

Das entkoppelt die Module und ist die Grundlage dafür, einzelne Module später ohne Rebuild zu extrahieren oder zu skalieren.

---

## 4. Booking-Architektur (das Herzstück)

Die Buchungslogik ist das umsatzkritischste und technisch heikelste Teil (Concurrency, Korrektheit, Geld). Sie verdient ein eigenes, robustes Design.

### 4.1 Resource-Modell

Alles Buchbare ist eine **Resource** oder eine **Session**:

- **Resource** = ein konkret reservierbares Objekt für ein Zeitfenster: ein **Tisch**, ein **Coach**. (Multi-Table = mehrere Resources im selben Zeitfenster.)
- **Session** = ein kapazitätsbasiertes Ereignis: **Open Play**, **Gruppentraining**, **Turnier**. Hier wird nicht ein Objekt exklusiv reserviert, sondern ein Platz von N gekauft.

Diese Zwei-Konzept-Trennung deckt alle vier Buchungsarten sauber ab, ohne Sonderfälle.

### 4.2 Verfügbarkeits-Berechnung

```
Verfügbarkeit(Resource, Zeitraum) =
      Öffnungszeiten(Standort)
    − bestehende Buchungen(Resource)
    − Blackouts/Wartung
    − reservierte Slots (Liga/Turnier/Event)
    − aktive Holds (Redis, noch nicht bezahlt)
```

Verfügbarkeit wird **on-demand** berechnet (nicht als riesige Slot-Tabelle materialisiert), mit Caching für häufige Abfragen. Slot-Granularität (30/60 Min.) ist **pro Standort konfigurierbar**.

### 4.3 Concurrency: keine Doppelbuchungen (kritisch)

Zwei Verteidigungslinien:

1. **Redis-Hold (Soft-Lock, UX-Ebene):** Beim Start des Checkouts wird ein Hold mit TTL gesetzt. Verhindert, dass zwei Nutzer parallel denselben Slot bis zur Zahlung „verfolgen". Läuft der Hold ab (kein Payment), wird der Slot automatisch frei.

2. **PostgreSQL Exclusion Constraint (Hard-Lock, Daten-Ebene — die eigentliche Garantie):**

```sql
-- Verhindert überlappende Buchungen derselben Resource auf DB-Ebene
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE booking_resources
  ADD CONSTRAINT no_overlap
  EXCLUDE USING gist (
    resource_id WITH =,
    time_range  WITH &&            -- && = "überlappt" für tstzrange
  )
  WHERE (status IN ('confirmed', 'held'));
```

Selbst bei Race Conditions, Bugs im App-Code oder parallelen Requests **kann die Datenbank keine zwei sich überlappenden Buchungen derselben Resource akzeptieren**. Das ist die wichtigste einzelne Design-Entscheidung der gesamten Booking-Engine — sie macht Doppelbuchungen strukturell unmöglich statt sie nur „meistens" zu vermeiden.

Für **kapazitätsbasierte Sessions** (Open Play / Gruppe / Turnier) wird stattdessen mit Transaktion + Zähler-Check abgesichert:

```sql
-- Atomar: nur erhöhen, wenn Kapazität nicht überschritten wird
UPDATE sessions
  SET registered_count = registered_count + :n
  WHERE id = :session_id
    AND registered_count + :n <= capacity;
-- 0 betroffene Zeilen ⇒ Session voll ⇒ Warteliste
```

### 4.4 Buchungs-Statusmaschine

```
 draft ──► held ──► pending_payment ──► confirmed ──► completed
   │         │             │                │
   │         └─ expired ◄──┘ (Timeout)      ├──► cancelled (Nutzer/Admin)
   └─ abandoned                             └──► refunded
```

Jeder Übergang ist auditierbar; `held`/`pending_payment` sind zeitlich begrenzt.

### 4.5 Payment-gekoppelter Ablauf (idempotent)

```
1. Hold setzen (Redis + DB-Row status=held)
2. Stripe PaymentIntent erstellen (Betrag aus Pricing-Engine, serverseitig!)
3. Nutzer zahlt (Karte/TWINT)
4. Stripe Webhook (payment_intent.succeeded) ──► Buchung confirmed (idempotent!)
5. Domain Event booking.confirmed ──► QR-Pass + E-Mail
6. Bei Fehler/Timeout: Hold freigeben, ggf. PaymentIntent canceln
```

**Wichtig:** Der Preis wird **immer serverseitig** aus der Pricing-Engine berechnet — nie aus dem Client übernommen (Manipulationsschutz). Webhooks sind **idempotent** (gleicher Event mehrfach = ein Ergebnis), da Stripe Events mehrfach senden kann.

### 4.6 Multi-Location-Logik

Jede Resource gehört zu genau einem Standort; Verfügbarkeit, Preise, Slot-Granularität und QR-Konfiguration sind **pro Standort** konfigurierbar. Standorte mit/ohne QR unterscheiden sich nur in der Access-Konfiguration (`has_qr_access`), nicht im Buchungs-Flow. So bleibt jeder neue Standort eine reine Konfigurations-Aufgabe — kein Code-Change.

---

## 5. Datenbank-Architektur

**Engine:** PostgreSQL (relational, ACID, transaktionssicher — zwingend für Booking & Payments). **Ergänzt durch** Redis (Holds, Cache, Queues) und einen Object Store (Bilder/Dokumente). Eine relationale DB ist hier korrekt, weil Buchungen, Verfügbarkeit, Geld und Liga-Tabellen stark relationale, konsistenzkritische Daten sind — NoSQL würde hier Konsistenz-Probleme erzeugen.

### 5.1 Entity-Relationship-Überblick (Kern)

```
users ──1:N── bookings ──N:M── resources        (über booking_resources)
  │              │
  │              └──1:1── payments
  │
  ├──1:N── session_registrations ──N:1── sessions ──N:1── locations
  ├──1:N── league_memberships ──N:1── leagues
  ├──1:N── tournament_registrations ──N:1── tournaments
  └──1:N── access_passes

locations ──1:N── resources (Tische, Coaches)
locations ──1:N── opening_hours / blackouts
locations ──1:N── pricing_rules

leagues ──1:N── matchdays ──1:N── matches ──1:1── results
tournaments ──1:N── rounds ──1:N── matches (wiederverwendet)
leagues/tournaments ──► rankings (materialisiert aus results)

events: event_inquiries ──► quotes ──► event_bookings
event_packages ──1:N── event_addons
```

### 5.2 Kern-Tabellen (vereinfachtes Schema)

**Identity & Access**

```
users(id PK, auth_provider_id, email UNIQUE, name, phone,
      rating INT, role, locale, marketing_consent BOOL,
      created_at, deleted_at NULL)            -- Soft-Delete für GDPR
consents(id PK, user_id FK, type, granted_at, revoked_at, source)
```

**Catalog (Standorte & Resources)**

```
locations(id PK, slug UNIQUE, name, address, geo POINT,
          has_qr_access BOOL, slot_granularity_min INT,
          timezone, settings JSONB, status)
resources(id PK, location_id FK, type ENUM('table','coach'),
          label, attributes JSONB, status)
opening_hours(id PK, location_id FK, weekday, open_time, close_time)
blackouts(id PK, resource_id FK NULL, location_id FK NULL,
          time_range tstzrange, reason)
```

**Booking Engine**

```
bookings(id PK, user_id FK NULL, location_id FK,
         type ENUM('table','open_play','training'),
         status, time_range tstzrange, total_amount, currency,
         payment_id FK NULL, source ENUM('web','admin','ocio'),
         created_at)
booking_resources(id PK, booking_id FK, resource_id FK,
                  time_range tstzrange,
                  EXCLUDE gist(resource_id =, time_range &&)
                    WHERE status IN ('held','confirmed'))   -- kein Overlap
sessions(id PK, location_id FK, type ENUM('open_play','group_training'),
         coach_id FK NULL, time_range tstzrange,
         capacity INT, registered_count INT, price_per_person)
session_registrations(id PK, session_id FK, user_id FK,
                      qty INT, status, payment_id FK NULL)
```

**Pricing**

```
pricing_rules(id PK, location_id FK NULL, applies_to ENUM,
              base_price, per_unit_price, peak_modifier JSONB,
              valid_range tstzrange, priority INT, active BOOL)
discounts(id PK, code UNIQUE NULL, type, value, conditions JSONB,
          usage_limit, used_count, valid_range)
```

**Payments**

```
payments(id PK, provider ENUM('stripe'), provider_ref,
         method ENUM('card','twint','applepay','googlepay'),
         amount, currency, status, idempotency_key UNIQUE,
         created_at)
refunds(id PK, payment_id FK, amount, reason, status, created_at)
```

**League**

```
leagues(id PK, name, season, location_id FK NULL, format, status)
league_memberships(id PK, league_id FK, user_id FK, team_id FK NULL,
                   joined_at, rating_start)
matchdays(id PK, league_id FK, date, location_id FK NULL)
matches(id PK, league_id FK NULL, tournament_id FK NULL,
        matchday_id FK NULL, round_id FK NULL,
        player_a FK, player_b FK, resource_id FK NULL,
        scheduled_at, status)
results(id PK, match_id FK UNIQUE, score JSONB, winner FK,
        confirmed_by FK, confirmed_at)
rankings(id PK, league_id FK NULL, tournament_id FK NULL,
         user_id FK, points, wins, losses, rating,
         updated_at)             -- materialisiert/aktualisiert aus results
```

**Tournament**

```
tournaments(id PK, name, type ENUM('singles_night','cup','fun'),
            location_id FK, starts_at, format ENUM('single_elim',
            'double_elim','round_robin','swiss'),
            capacity, fee, status)
tournament_registrations(id PK, tournament_id FK, user_id FK,
                         seed INT NULL, status ENUM('confirmed',
                         'waitlist','cancelled'), payment_id FK NULL)
rounds(id PK, tournament_id FK, index, name)
```

**Events (B2B)**

```
event_packages(id PK, name, type, base_price, per_person_price,
               min_pax, max_pax, duration_min, inclusions JSONB, active)
event_addons(id PK, package_id FK NULL, name, price, unit)
event_inquiries(id PK, contact_name, contact_email, company,
                package_id FK, location_id FK, pax, date,
                duration_min, addons JSONB, estimated_price,
                status ENUM('new','quoted','confirmed','lost'),
                created_at)
quotes(id PK, inquiry_id FK, final_price, valid_until, status)
event_bookings(id PK, quote_id FK, booking_id FK NULL,
               deposit_payment_id FK NULL, status)
```

**Access / QR**

```
access_passes(id PK, booking_id FK NULL, session_registration_id FK NULL,
              user_id FK, location_id FK, token_hash,
              valid_range tstzrange, max_uses INT, used_count INT,
              status ENUM('active','used','revoked'))
access_events(id PK, access_pass_id FK, location_id FK,
              scanned_at, result ENUM('granted','denied'), device_id)
```

**Admin / Audit**

```
staff(id PK, user_id FK, status)
role_bindings(id PK, staff_id FK, role ENUM('super_admin','admin',
              'location_manager','coach','finance'),
              location_id FK NULL)            -- location-scoped RBAC
audit_log(id PK, actor_id, action, entity_type, entity_id,
          diff JSONB, ip, created_at)
notifications(id PK, user_id FK, channel, template, payload JSONB,
              status, sent_at)
```

### 5.3 Design-Entscheidungen mit Begründung

- **`tstzrange` + GIST Exclusion Constraint** für Buchungen: verhindert Overlaps auf DB-Ebene (siehe 4.3). Wichtigste Integritäts-Entscheidung.
- **Polymorphe `matches`** (league_id ODER tournament_id): Liga- und Turnierspiele teilen sich eine Tabelle → ein Resultat-/Ranking-System für beides, weniger Code.
- **`rankings` materialisiert** aus `results`: schnelle Tabellen-Anzeige ohne teure Live-Aggregation; per Domain Event nach jedem bestätigten Resultat aktualisiert.
- **`JSONB`** für variable Strukturen (Attribute, Add-ons, Pricing-Modifier, Settings): Flexibilität ohne Schema-Migration für jeden Sonderfall — aber **kritische, abfragbare Felder bleiben echte Spalten**.
- **`source`-Feld** auf bookings (`web`/`admin`/`ocio`): macht spätere Ocio-/Channel-Integration ohne Schema-Änderung möglich (integration-ready).
- **Soft-Delete (`deleted_at`)** + Audit-Log: GDPR/revDSG-konformes Löschen mit Nachvollziehbarkeit.
- **`idempotency_key`** auf payments: schützt gegen doppelte Verbuchung bei Webhook-Retries.

---

## 6. Security-Architektur

Security ist **by design**, nicht nachgelagert. Für eine Schweizer Plattform mit Kundendaten und Payments gelten **revDSG** (revidiertes Datenschutzgesetz CH) und **GDPR** (EU-Kunden), plus **PCI-DSS** (durch Stripe-Auslagerung weitgehend abgedeckt).

### 6.1 Authentifizierung (AuthN)

- **Managed Auth** (z. B. Supabase Auth, Clerk oder Auth0) — wir bauen kein eigenes Passwort-Handling (häufige Schwachstellenquelle). User-Profildaten liegen aber in **unserer** DB (nur die Auth-Referenz kommt vom Provider).
- **Login-Methoden:** E-Mail/Magic-Link (niedrige Mobile-Friktion), Social Login, **Passkeys/WebAuthn** (passwortlos, phishing-resistent).
- **MFA verpflichtend für Admin/Staff** (mind. TOTP, idealerweise Passkey/Hardware-Key).
- **Gast-Checkout** ohne Account, aber mit verifizierter E-Mail für die Buchungsbestätigung.

### 6.2 Autorisierung (AuthZ) — RBAC, location-scoped

```
guest          → nur Public + eigener Checkout
player/member  → eigene Buchungen, Liga, Turniere, Profil
coach          → eigene Trainingsslots + zugeordnete Sessions
location_mgr   → Admin NUR für zugeordnete Standorte (scoped)
finance        → Transaktionen, Refunds, Reports
admin          → standortübergreifend
super_admin    → Plattform-Settings, Integrationen, RBAC
```

Berechtigungen werden **server-seitig** auf jedem Endpoint geprüft (nie nur im Frontend ausgeblendet). `location_manager` ist **location-scoped** — ein Manager von Standort A sieht/ändert niemals Daten von Standort B.

### 6.3 Datenschutz & Compliance (revDSG + GDPR)

- **Datenresidenz:** Hosting in **EU/CH** (z. B. Exoscale/CH, oder EU-Region eines Cloud-Providers). Vermeidet Drittland-Transfer-Probleme.
- **Datenminimierung:** Nur erheben, was nötig ist. Keine sensiblen Sonderkategorien.
- **Consent-Management:** Marketing-Einwilligung getrennt von Vertragsdaten, granular, widerrufbar (`consents`-Tabelle).
- **Betroffenenrechte:** Self-Service **Daten-Export** und **Löschung** unter `/app/profil/datenschutz` (Soft-Delete + Anonymisierung; rechtlich aufzubewahrende Belege wie Rechnungen bleiben pseudonymisiert).
- **Auftragsverarbeitung (DPA):** mit allen Subprozessoren (Stripe, Auth-Provider, E-Mail, Hosting).
- **Aufbewahrung & Löschkonzept:** definierte Retention-Fristen pro Datenart.

### 6.4 Payment-Security

- **Keine Kartendaten bei uns.** Stripe Elements / Payment Intents → PCI-Scope minimal. Wir speichern nur Provider-Referenzen.
- **Serverseitige Preisberechnung** (Client-Beträge werden nie vertraut).
- **Webhook-Signaturprüfung** (Stripe-Signing-Secret) + **Idempotenz**.
- **3D-Secure / SCA** durch Stripe; TWINT-Flow gekapselt im Payment-Adapter.

### 6.5 QR-/Zutritts-Security

- QR-Pass = **signierter, zeitgebundener Token** (HMAC oder kurzlebiges JWT), gebunden an Buchung + Standort + Gültigkeitsfenster.
- **Offline-verifizierbar** (Signaturprüfung ohne Live-DB) → Zutritt funktioniert auch bei Netzausfall am Standort.
- **Anti-Replay:** Einmal-/Limited-Use (`max_uses`/`used_count`), **Revocation** bei Stornierung/Refund.
- **Rate-Limiting** auf Scans, Logging aller Zutritts-Events (`access_events`) für Audit & Missbrauchserkennung.

### 6.6 API- & App-Security (OWASP Top 10)

- Input-Validation & strikte Typisierung (z. B. Zod) auf allen Endpoints.
- **Rate-Limiting** (Redis) gegen Brute-Force/Scraping/Booking-Bots.
- CSRF-Schutz (bei Cookie-Auth), strikte CORS-Policy, Security-Header (CSP, HSTS).
- **Secrets-Management** (kein Secret im Code/Repo; Vault/Provider-Secrets).
- **Dependency-Scanning** (Dependabot/Snyk) + automatisierte CVE-Checks in CI.
- **WAF/CDN-Schutz** (z. B. Cloudflare) gegen DDoS/Bots; CAPTCHA auf Anfrage-/Signup-Formularen.

### 6.7 Operative Sicherheit

- **Least Privilege** für DB-/Service-Accounts.
- **Audit-Log** für alle admin-/finanz-/zugriffsrelevanten Aktionen (`audit_log`).
- **Backups** (automatisiert, verschlüsselt) **mit getestetem Restore** (ein Backup ohne getesteten Restore ist kein Backup).
- **Monitoring & Alerting** (Sentry für Errors, Uptime-Monitoring, Anomalie-Alerts auf Payments/Access).
- **Incident-Response-Plan** + Meldewege (revDSG-Meldepflicht bei Datenpannen).

---

## 7. MVP-Definition

Das MVP ist das **Minimum, das Umsatz erzeugt und den Betrieb trägt**: Leute können standortübergreifend buchen und bezahlen, Event-Leads werden erfasst und automatisch bepreist, und das Team kann alles im Admin steuern. Liga- und Turnier-Tiefe sowie Community kommen bewusst **nach** dem Launch.

### 7.1 MVP-Scope (Must-Have für Launch)

| # | Feature | Begründung |
|---|---|---|
| 1 | **Multi-Location** (Standort-Modell, Config-getrieben) | Kernanforderung; muss von Anfang an im Datenmodell sein |
| 2 | **Tisch-Buchung Single + Multi-Table** | Umsatz-Kern, Conversion-kritisch |
| 3 | **Open Play** (Capacity-Sessions) | Zweite Haupt-Buchungsart |
| 4 | **Training-Buchung** (Coach als Resource) | Dritte Buchungsart, klares Angebot |
| 5 | **Payments** (Stripe inkl. **TWINT**) + Confirmation | Ohne Bezahlung kein Geschäft; TWINT Pflicht im CH-Markt |
| 6 | **QR-Access** (für QR-Standorte) + manueller Check-in (Nicht-QR) | Betrieb/Zutritt; beide Standort-Typen abgedeckt |
| 7 | **Turnier-Anmeldung** (Signup + Liste + Startgeld) | Hoher Marketing-/Community-Pull, technisch schlank |
| 8 | **Event-Anfrage-Flow + automatisches Pricing** | B2B-Umsatz (Firmen), klarer Differenzierer |
| 9 | **Admin-Dashboard** (Standorte, Tische, Schedules, Buchungen, Sessions, Events/Leads, Finanzen-Basis) | Ohne Backoffice kein Betrieb |
| 10 | **Identity / Account** (inkl. **Gast-Checkout**) | Conversion; Account optional post-purchase |

### 7.2 Bewusst NICHT im MVP

- **Voll ausgebautes Liga-System** (Rankings-Automatik, Spieltag-Engine, Resultat-Workflow) → Phase 2. Im MVP nur: Liga-Info + „beitreten" (Lead/Anmeldung).
- **Turnier-Brackets-Automatik & Live-Resultate** → Phase 2 (MVP: Anmeldung + manuelle Resultatpflege).
- **Community/Social** (Spieler finden, Feed, Matchmaking) → Phase 3 (Ocio-Hook).
- **Native App** → Phase 3 (MVP ist PWA, mobil app-ähnlich).
- **Self-Service-Event-Instant-Booking** (volle Automatik ohne Admin) → Phase 2/3 (MVP: Estimate + Lead + Admin-Quote).
- **Memberships/Abos/Wallet/Credits** → Phase 2.
- **Ocio-Integration** → Phase 3 (integration-ready, aber keine Launch-Abhängigkeit).

### 7.3 MVP-Definition of Done

Ein Nutzer kann auf dem Smartphone in unter 2 Minuten einen Tisch an einem beliebigen Standort finden, buchen, mit TWINT bezahlen, erhält einen QR-Pass und kommt damit rein — und das Team sieht/steuert alles im Admin. Eine Firma kann eine Event-Anfrage mit sofortigem Preis-Estimate stellen.

---

## 8. Priorisierung (MoSCoW)

### 8.1 MoSCoW-Übersicht

| Priorität | Features |
|---|---|
| **Must** (MVP, Phase 1) | Multi-Location · Tisch Single/Multi · Open Play · Training · Payments+TWINT · QR-Access + Check-in · Turnier-Anmeldung · Event-Anfrage + Auto-Pricing · Admin-Dashboard · Identity/Gast-Checkout |
| **Should** (Phase 2) | Liga-System (Rankings/Spieltage/Resultate) · Turnier-Brackets/Resultat-Automatik · Memberships/Wallet/Credits · Notifications (E-Mail→Push) · Community-Profile · Finanz-Reports erweitert |
| **Could** (Phase 3) | Native App · **Ocio-/Aggregator-Integration** · Dynamic Pricing · Loyalty/Gamification/Leaderboards · Self-Service-Event-Instant-Booking · Matchmaking |
| **Won't** (vorerst) | Voll-Social-Network · Third-Party-Venue-Marktplatz · KI-Empfehlungs-Engine eigen (zunächst über Ocio denkbar) |

### 8.2 Priorisierungs-Logik

Priorisiert wird nach **Umsatz-Nähe × Betriebs-Notwendigkeit × Aufwand**:

1. **Conversion-/Umsatz-kritisch zuerst:** Buchung + Payment + Event-Lead-Gen erzeugen direkt Umsatz → höchste Priorität.
2. **Betriebs-Notwendigkeiten** (Admin, QR/Check-in) parallel dazu — ohne sie kann der Umsatz nicht abgewickelt werden.
3. **Engagement-/Retention-Features** (Liga, Turnier-Tiefe, Community) danach — sie binden, erzeugen aber nicht den ersten Umsatz.
4. **Differenzierungs-/Wachstums-Features** (App, Ocio-Distribution, Gamification) zuletzt, wenn der Kern trägt.

**Wichtig:** Auch wenn Liga/Community erst in Phase 2/3 *gebaut* werden, sind sie im **Datenmodell von Anfang an angelegt** (siehe Kap. 5). So vermeiden wir den teuersten Fehler — eine Datenstruktur, die später einen Rebuild erzwingt.

---

## 9. Technologie-Stack-Empfehlung

Auswahlkriterien: **schnell baubar, mobil-stark, ein durchgängiges TypeScript-Ökosystem** (ein Sprachstack für Web, Backend und später Native App spart Team-Komplexität), **Managed Services** für alles Undifferenzierte, **EU/CH-Datenresidenz**.

### 9.1 Empfohlener Stack

| Layer | Empfehlung | Begründung / Alternative |
|---|---|---|
| **Frontend** | **Next.js (React) + TypeScript + Tailwind CSS**, als **PWA** | SSR/SEO für Public-Seiten, App-Feeling mobil ohne Native-Build; Alt.: Remix |
| **UI-System** | **Komponentenbibliothek** (z. B. shadcn/ui) + Design-Tokens | Konsistenz, Tempo, Mobile-first |
| **Backend** | **NestJS (Node/TypeScript)** als **Modular Monolith** | Klare Modulgrenzen, DI, später extrahierbar; Alt.: NestJS+Fastify |
| **API** | **REST + OpenAPI** (extern), **tRPC** (intern Web↔Backend) | Dokumentiert für Drittsysteme; typsicher intern |
| **DB** | **PostgreSQL** (managed) + **Prisma/Drizzle ORM** (+ rohes SQL für Booking-Constraints) | Transaktionssicher; ORM für Tempo, SQL für die kritischen Constraints |
| **Cache/Holds/Queues** | **Redis** + **BullMQ** | Holds, Rate-Limit, Background-Jobs (E-Mail, Pricing, Notifications) |
| **Auth** | **Supabase Auth / Clerk / Auth0** (managed) | Kein eigenes Passwort-Handling; Passkeys/MFA out-of-the-box |
| **Payments** | **Stripe** (Karte, **TWINT**, Apple/Google Pay) | CH-tauglich, PCI-Auslagerung; Alt./Ergänzung CH-nativ: **Datatrans** oder **Payrexx** für TWINT |
| **E-Mail** | **Resend** oder **Postmark** | Transaktional zuverlässig, einfache Templates |
| **Hosting Frontend** | **Vercel** (oder EU-Region) | Optimal für Next.js, CDN, Preview-Deployments |
| **Hosting Backend/DB** | **EU/CH-Region** (Exoscale CH / Fly.io EU / Railway / Render) + managed Postgres | Datenresidenz revDSG/GDPR |
| **Object Store** | S3-kompatibel (EU/CH) | Bilder, Belege, QR-Assets |
| **Observability** | **Sentry** + Uptime-Monitoring + strukturierte Logs | Fehler-/Performance-Sicht ab Tag 1 |
| **CI/CD** | **GitHub Actions** | Tests, Lint, Security-Scan, Deploy |
| **Infra-as-Code** | Terraform/Pulumi (ab Phase 2) | Reproduzierbare Umgebung |
| **Native App (später)** | **React Native / Expo** | Teilt TypeScript-Domänentypen mit Web → kein Doppel-Stack |

### 9.2 Begründung der wichtigsten Wahl

- **Warum Modular Monolith statt Microservices?** Bei kleinem Team sind Microservices zum Start fast immer ein Eigentor (Betriebs-Overhead, verteilte Transaktionen, Debugging-Hölle). Ein gut modularisierter Monolith ist schneller, billiger, einfacher — und die sauberen Modulgrenzen erlauben später das gezielte Herauslösen einzelner Services (z. B. Booking) **ohne Rebuild**.
- **Warum durchgängig TypeScript?** Ein Sprach-Ökosystem über Frontend, Backend und Native App reduziert kognitive Last, ermöglicht geteilte Typen/Validierung (z. B. Zod-Schemas als Single Source of Truth) und beschleunigt ein kleines Team massiv.
- **Warum PostgreSQL?** Booking + Geld + Liga = stark relationale, konsistenzkritische Daten. Postgres bietet genau die Werkzeuge (Transaktionen, Exclusion Constraints, JSONB für Flexibilität) — das beste aus relationaler Strenge und Flexibilität.
- **Warum Managed Services?** Auth, Payments, E-Mail, Hosting sind **undifferenziert** — hier entsteht kein Wettbewerbsvorteil. Sie selbst zu bauen kostet Zeit und erzeugt Sicherheitsrisiko. „Rent the muscle" = hier liegt die Geschwindigkeit, ohne den Kern zu verkaufen.

---

## 10. Risiken & Bottlenecks

| # | Risiko / Bottleneck | Schweregrad | Mitigation |
|---|---|---|---|
| 1 | **Doppelbuchungen / Race Conditions** | Hoch | Postgres Exclusion Constraint (Hard-Lock) + Redis-Holds (Soft-Lock); idempotente Webhooks |
| 2 | **Ocio-Abhängigkeit** (pre-launch Vendor) | Hoch | Keine Launch-Abhängigkeit; nur als Adapter/Channel in Phase 3; Kern bleibt eigenständig |
| 3 | **TWINT/Payment-Integration in CH** | Mittel | Früh Stripe-TWINT prüfen; CH-Fallback Datatrans/Payrexx; Payment hinter Adapter |
| 4 | **Scope-Creep** (Liga/Turnier/Community blähen auf) | Hoch | Strikte MoSCoW-Disziplin; Datenmodell vorbereitet, Features phasiert |
| 5 | **Datenresidenz / Compliance** (revDSG/GDPR) | Mittel-Hoch | EU/CH-Hosting; DPAs; Consent + Lösch-/Export-Self-Service ab MVP |
| 6 | **Multi-Location-Komplexität** (variierende Preise/Zeiten) | Mittel | Config-getriebenes Standort-Modell; neue Standorte = Config, kein Code |
| 7 | **QR-/Door-Hardware-Integration** | Mittel | Offline-fähige Token-Verifikation; manueller Check-in als Fallback; Hardware abstrahiert |
| 8 | **Lastspitzen** (Singles Night, Event-/Turnier-Launch) | Mittel | Caching (Verfügbarkeit), Queues, Autoscaling, Hold-Pattern |
| 9 | **Begrenzte Team-Kapazität** (Founder + wenige Devs) | Hoch | Managed Services, Modular Monolith (kein Microservice-Overhead), klare Phasen |
| 10 | **Mobile-Conversion** (Funnel-Abbruch) | Hoch | Gast-Checkout, minimale Schritte, Live-Preis, PWA-Performance, TWINT/Wallets |
| 11 | **Vendor Lock-in** (Auth/Payment/Hosting) | Mittel | Anti-Corruption Layer/Adapter; Datenhoheit in eigener DB |
| 12 | **Pricing-Logik-Fehler** (falsche Beträge) | Mittel-Hoch | Serverseitige Pricing-Engine, Unit-Tests auf Preisregeln, Audit-Trail |

**Top-3-Fokus für den Founder:** (1) Booking-Concurrency sauber bauen, (2) Scope-Disziplin halten, (3) Ocio nicht zur Launch-Abhängigkeit machen. Diese drei entscheiden über „funktioniert & skaliert" vs. „Rebuild in 12 Monaten".

---

## 11. Ocio-Integration vs. vollständig eigenes System (Kern-Analyse)

Dies ist die strategisch wichtigste Entscheidung — daher ausführlich.

### 11.1 Was Ocio tatsächlich ist (Recherche-Ergebnis)

**Ocio** wird von der **AGON Partners Solution GmbH** (Wilen b. Wollerau, CH) entwickelt. Laut Anbieter-Beschreibung ist Ocio eine **B2C-Discovery-, Community- und Gruppenbuchungs-Plattform für „premium leisure"**: Nutzer entdecken Freizeit-/Sport-/Kultur-Erlebnisse, bilden Gruppen, vernetzen sich, erhalten **AI-gestützte Empfehlungen**; Anbieter profitieren von Reichweite, Gruppenbildung, **Ticketing & Cross-Selling** und Community-Bindung. Die Seite weist Ocio als **noch nicht öffentlich verfügbar** aus („available for public access soon, register your interest").

**Entscheidende Erkenntnis:** Ocio ist primär ein **Nachfrage-/Community-/Distributions-Layer** — **kein** tiefes Betriebs-/Buchungssystem mit Echtzeit-Tisch-Verfügbarkeit, Multi-Table-Concurrency, QR-Zutritt, Liga-Engine, Turnier-Brackets und automatischem Event-Pricing. Genau diese operativen Kernfunktionen braucht die Ping Pong Lounge aber.

**Konsequenz:** Die Frage „Ocio **oder** Custom" ist eigentlich ein **Kategorie-Missverständnis**. Ocio würde **auf** einem Buchungskern sitzen (als Channel), nicht ihn **ersetzen**. Die echte Frage lautet: *Wer betreibt den operativen Buchungskern?*

### 11.2 Die drei realen Optionen

| Option | Was es bedeutet | Stärke | Schwäche |
|---|---|---|---|
| **A. Vollständig eigenes System** | Booking-Core, Liga, Turnier, Event, QR, Admin selbst (auf Managed Infra) | Volle Daten-/UX-/Brand-Hoheit; perfekt passend; kein Lock-in | Mehr Eigenbau (durch Managed Services aber begrenzt) |
| **B. Booking-SaaS kaufen** (z. B. **Eversports**, Playtomic, MATCHi) | Operativen Kern als fertige SaaS mieten | Schnellster Start für reine Court-Buchung; gepflegt | Schlechter Fit für Lounge/Community/QR/eigene Brand; Pro-Standort-Gebühren; Lock-in; UX nicht eigen |
| **C. Ocio als Channel integrieren** | Ocio liefert Discovery/Community/Distribution **on top** | Reichweite, Community, AI-Empfehlungen | Pre-launch, kein Betriebskern, Abhängigkeit; ersetzt A nicht |

Zur Einordnung der „Buy"-Alternative: **Eversports Manager** (Wien, DACH-stark) ist die reifste SaaS für Facility-Management (Courts, Kurse, Payments, Members) mit GraphQL-Provider-API (ab ~50 €/Monat/Standort). Sie ist technisch solide — passt aber konzeptionell auf **Vereins-/Studio-Court-Buchung**, nicht auf das **Social-Lounge-+-Community-+-Event-Brand-Erlebnis**, das die Ping Pong Lounge sein will. Die gewünschte „nicht klassische Sportverein-Website" lässt sich mit einer generischen SaaS-UI schwer realisieren.

### 11.3 Vergleichsmatrix (gewichtet)

| Kriterium | A. Custom Core | B. Booking-SaaS | C. Ocio-Channel |
|---|---|---|---|
| Time-to-Market | Mittel (mit Managed Infra gut) | **Schnell** (Standard-Fall) | n/a (kein Kern) |
| Fit für Lounge/Community/Brand | **Sehr hoch** | Niedrig-mittel | Mittel (Community) |
| Daten-/UX-Hoheit | **Voll** | Gering | Gering |
| Liga/Turnier/Event-Fit | **Sehr hoch** (eigenes Modell) | Niedrig | Niedrig |
| QR/Access-Kontrolle | **Voll** | Eingeschränkt | Keine |
| Kostenmodell | Infra + Dev | Pro Standort/Monat | Vermutl. Provision/Listing |
| Vendor-Risiko | **Gering** | Mittel | **Hoch** (pre-launch) |
| Lock-in | **Keiner** | Mittel-hoch | Mittel |
| Skalierbarkeit (eigene Roadmap) | **Voll** | Durch Vendor begrenzt | Durch Vendor begrenzt |
| Reichweite/Distribution | Selbst aufbauen | Teils Marktplatz | **Stärke von Ocio** |

### 11.4 Empfehlung (gegeben: „schnell live" **und** „kein Rebuild")

> **Eigenen, schlanken Booking-Core bauen (Option A) auf Managed-Building-Blocks — und Ocio (sowie ggf. Eversports-Aggregator-Feeds) als spätere, austauschbare Distributions-/Community-Schicht über einen Adapter anbinden (Option C in Phase 3). Booking-SaaS (Option B) nur als Notfall-Beschleuniger erwägen, falls Time-to-Market alles überstimmt — dann aber bewusst als temporäre Brücke mit Exit-Plan.**

Begründung im Detail:

1. **„Schnell live" kommt aus Managed Services, nicht aus dem Auslagern des Kerns.** Stripe, Managed Auth, Managed Postgres und ein Modular Monolith bringen die Geschwindigkeit. Der eigentliche Buchungs-/Liga-/Event-Code ist überschaubar und ist euer **IP** — genau das, womit ihr euch differenziert.
2. **Ocio ist pre-launch** → es als Launch-Abhängigkeit zu nehmen, ist ein unkalkulierbares Risiko (kein öffentliches Produkt, keine bestätigte API, kein Track-Record). Es jetzt zu *integrieren* würde den Launch verzögern, nicht beschleunigen.
3. **Ocio ersetzt den Kern ohnehin nicht** (kein Tisch-Slot-Engine/QR/Liga/Turnier/Event-Pricing). Selbst wer Ocio nutzt, braucht den eigenen Betriebskern.
4. **Kein Rebuild durch Architektur:** Das `source`-Feld auf Buchungen, der Adapter-Layer und die API-first-Struktur machen die spätere Ocio-Anbindung zu einer **additiven** Integration — kein Umbau. Ihr behaltet die Datenhoheit; Ocio wird ein Kanal, der eure API konsumiert.
5. **Ocio bleibt strategisch attraktiv — als Wachstums-/Reichweiten-Hebel in Phase 3**, sobald der Kern trägt und Ocio öffentlich/stabil ist. Bis dahin beobachten und Kontakt halten (beide Schweizer Firmen).

**Konkreter Architektur-Hook für Ocio:** Eine `IntegrationChannelAdapter`-Schnittstelle (mit `OcioAdapter` als einer Implementierung), die (a) Verfügbarkeit/Angebote nach außen exponiert und (b) eingehende Buchungen mit `source='ocio'` in den eigenen Booking-Core schreibt — durch dieselben Holds/Constraints wie Web-Buchungen. So ist Ocio ab Tag 1 „integration-ready", aber zu null Prozent „launch-blocking".

---

## 12. Entwicklungs-Roadmap

Zeitangaben sind Richtwerte für ein **kleines Team (1–3 Entwickler)**; sie skalieren mit der Teamgröße.

### Phase 0 — Foundations (Woche 0–3)

Ziel: tragfähiges Fundament, auf dem alles Weitere ohne Rebuild wächst.

- Domänenmodell & DB-Schema final (inkl. Liga/Turnier/Event-Tabellen — auch wenn Features später kommen).
- Infra: Repos, CI/CD, Managed Postgres + Redis (EU/CH), Hosting, Secrets, Observability (Sentry).
- Auth (Managed) + RBAC-Grundgerüst.
- Booking-Core-Skeleton mit **Exclusion Constraint** + Hold-Mechanik (das Risiko zuerst entschärfen).
- Design-System / UI-Kit (Tokens, Komponenten), Mobile-first.

### Phase 1 — MVP / Launch (Woche 3–12)

Ziel: umsatzfähige, betreibbare Plattform live.

- **Buchung:** Tisch (Single + Multi), Open Play, Training — kompletter Flow inkl. Verfügbarkeit, Holds, Pricing.
- **Payments:** Stripe + **TWINT**, Confirmation, Refund-Basis, idempotente Webhooks.
- **QR-Access** + manueller Check-in (Nicht-QR-Standorte).
- **Turnier-Anmeldung** (Signup + Startgeld + Liste/Warteliste).
- **Event-Anfrage + automatisches Pricing** (Estimate → Lead → Admin-Quote).
- **Admin-Dashboard** (Standorte/Resources/Schedules, Buchungskalender, Sessions, Events/Leads, Finanz-Basis, RBAC).
- **Identity** inkl. Gast-Checkout; E-Mail-Notifications.
- **Public-/Marketing-Seiten** (SEO) + Locations.
- **Launch** mit 1–2 Standorten, danach iterieren.

### Phase 2 — Engagement & Retention (Monat 4–6)

Ziel: aus Buchern wiederkehrende Community machen.

- **Liga-System** voll: Rankings, Spieltage, Resultat-Workflow, „beitreten".
- **Turnier-Brackets** + Resultat-Automatik + Live-Stand.
- **Memberships / Wallet / Credits**, Rabatte/Gutscheine.
- **Notifications** ausbauen (Erinnerungen, Push via PWA).
- **Community-Profile** (Basis), erweiterte Finanz-Reports.

### Phase 3 — Wachstum & Ökosystem (Monat 6–12+)

Ziel: Reichweite, App-Ökosystem, Differenzierung.

- **Native App** (React Native/Expo) auf bestehender API.
- **Ocio-/Aggregator-Integration** über Adapter (Distribution/Community).
- **Dynamic Pricing**, **Loyalty/Gamification/Leaderboards**.
- **Self-Service-Event-Instant-Booking** (Automatik ohne Admin).
- Matchmaking / Social-Features.

### Roadmap auf einen Blick

```
Phase 0  [Woche 0–3]    Foundations: Schema, Infra, Auth, Booking-Skeleton
Phase 1  [Woche 3–12]   MVP LAUNCH: Booking+Payment+QR+Turnier+Event+Admin
Phase 2  [Monat 4–6]    Liga, Turnier-Brackets, Memberships, Notifications
Phase 3  [Monat 6–12+]  Native App, Ocio, Dynamic Pricing, Gamification
```

---

## 13. Wireframe-Empfehlungen

**Prinzip:** Mobile-first, conversion-first, „weniger Schritte = mehr Umsatz". Keine klassische Vereins-/Restaurant-Optik, sondern modernes Sports-/Community-Produkt-Gefühl (klar, schnell, energetisch).

### 13.1 Schlüssel-Screens (zu prototypisieren in Figma)

| Screen | Wichtigste Elemente | Conversion-Fokus |
|---|---|---|
| **Home / Discovery** | Standort-Quick-Select, „Jetzt buchen"-CTA, Open Play heute, nächstes Turnier/Event | Sofort in den Buchungs-Funnel |
| **Location-Detail** | Tische, Öffnungszeiten, QR-Info, Karte, prominenter Buchen-CTA | Vom Stöbern zur Buchung |
| **Booking-Flow** | Schrittweise: Datum→Standort→Slot/Tisch→Add-ons→Preis→Checkout, **sticky CTA**, Fortschrittsanzeige, Live-Preis | Minimale Friktion, Preis-Transparenz |
| **Open Play / Training** | Session-Liste mit Restplätzen, Coach-Auswahl | Knappheit sichtbar (Restplätze) |
| **Checkout** | Gast-Checkout zuerst, TWINT/Wallet prominent, Trust-Signale | Abbruch minimieren |
| **Confirmation** | QR-Pass groß, „Zum Wallet/Kalender hinzufügen", Teilen | Bestätigungs-Sicherheit + Sharing |
| **Liga** | Tabelle, eigene Position hervorgehoben, nächste Spieltage | Engagement/Retention |
| **Turniere** | Liste→Detail→Anmeldung, Bracket-Ansicht | Signup-Conversion |
| **Events (B2B)** | Package-Auswahl, Personen/Datum-Eingabe, **Live-Preis-Estimate**, Anfrage-CTA | Lead-Gen mit Preis-Transparenz |
| **Account / Meine Buchungen** | Kommende Buchungen + QR, Verlauf, Stornierung | Self-Service, weniger Support |
| **Admin** | Tages-Übersicht, Buchungskalender, schnelle manuelle Buchung | Betriebs-Effizienz |

### 13.2 Wireframe-Leitlinien

- **Booking-Funnel als eigener, ablenkungsarmer Flow** (kein Standard-Header/Footer im Checkout).
- **Sticky Price + CTA** am unteren Rand (Daumen-Reichweite auf Mobile).
- **Live-Preis** überall, wo konfiguriert wird (Tisch-Add-ons, Event-Estimate).
- **Knappheits-Signale** (Restplätze, „nur noch 2 Tische frei") wo ehrlich möglich.
- **Gast-Checkout vor Login** — Account erst nach Kauf anbieten.
- **Skeleton-Loading** statt Spinner; Verfügbarkeit gefühlt instant.
- **Maximal 3–4 sichtbare Schritte** bis Zahlung.

### 13.3 Empfohlenes Vorgehen

Low-Fidelity-Wireframes (Papier/FigJam) → klickbarer Figma-Prototyp **nur der Kern-Flows** (Tisch-Buchung, Event-Anfrage) → Usability-Test mit 3–5 echten Nutzern am Smartphone → **erst dann** UI-Build. Das verhindert teures Nachbauen.

---

## 14. Backend-Empfehlungen

### 14.1 Architektur-Stil

- **Modular Monolith** mit strikten Modulgrenzen (siehe Kap. 3). Jedes Modul hat eine **öffentliche Service-Schnittstelle**; andere Module rufen **nie** direkt fremde Repositories/Tabellen auf.
- **Domain-Driven Light:** Pro Modul `controller → service (Domänenlogik) → repository (Datenzugriff)`. Geschäftsregeln im Service, nicht im Controller oder ORM-Query.
- **Domain Events** (interner Bus) zur Entkopplung (`booking.confirmed` → QR, E-Mail, Analytics). Erleichtert spätere Service-Extraktion.

### 14.2 API-Design

- **API-first**, versioniert (`/api/v1`). **OpenAPI**-Spezifikation als Vertrag (auch für künftige App & Ocio).
- Intern **tRPC** zwischen Next.js und Backend für End-to-End-Typsicherheit; extern **REST** für Drittsysteme.
- **Konsistente Fehler-Contracts** (Problem+JSON), klare Statuscodes.

### 14.3 Robustheit-Patterns (Pflicht)

- **Idempotenz** für alle zahlungs-/buchungsrelevanten Schreiboperationen (Idempotency-Keys), kritisch für Webhook-Retries.
- **Transaktionen** um Booking + Payment-Statuswechsel; Exclusion Constraints als letzte Verteidigung.
- **Outbox-Pattern** für zuverlässiges Event-/E-Mail-Versenden (kein verlorener Confirmation-Mail bei Crash).
- **Background-Jobs** (BullMQ/Redis): E-Mails, Pricing-Berechnung, Hold-Expiry, Ranking-Updates, Reminder.
- **Adapter/Anti-Corruption Layer** für Stripe, E-Mail, QR-Hardware, **Ocio** — Drittsysteme nie direkt im Domänencode.
- **Feature Flags** für phasiertes Ausrollen (Liga, Ocio) ohne Branch-Chaos.

### 14.4 Qualität & Betrieb

- **Tests:** Unit-Tests für Pricing-/Booking-Logik; **Integrationstests gegen eine echte Postgres-Instanz** (nicht gemockt!) für Verfügbarkeit/Concurrency/Constraints — genau dort, wo Bugs Geld kosten.
- **Migrations** versioniert (z. B. Drizzle/Prisma Migrate), reversibel.
- **Observability:** strukturierte Logs mit Correlation-ID, Sentry, Metriken (Buchungen, Conversion, Payment-Fehler, Hold-Expiry-Rate).
- **Seeding/Fixtures** für realistische Dev-/Test-Daten (Standorte, Tische, Sessions).
- **Rate-Limiting & Input-Validation** (Zod) auf allen öffentlichen Endpoints.

### 14.5 Skalierungs-Pfad (ohne Rebuild)

```
Start:  1 Deployment (Modular Monolith) + 1 Postgres + 1 Redis
Wachstum: Read-Replicas, mehr App-Instanzen (stateless), CDN-Cache
Später: einzelne Module (z. B. Booking, Notify) als eigene Services
        herauslösen — möglich, WEIL die Modulgrenzen sauber sind
```

Der entscheidende Punkt: Skalierung ist eine **graduelle**, additive Maßnahme — nie ein Big-Bang-Rebuild, weil die Architektur von Tag 1 die Bruchlinien (Module, Events, Adapter) vorgezeichnet hat.

---

## 15. Admin-Dashboard-Struktur

Das Admin ist **rollen-basiert** (RBAC) und **location-scoped**: Ein `location_manager` sieht nur seine Standorte, `super_admin` alles.

### 15.1 Struktur & Module

| Bereich | Funktionen | Primäre Rolle |
|---|---|---|
| **Übersicht / Dashboard** | Heutige Buchungen, Auslastung pro Standort, Tagesumsatz, offene Event-Leads, Alerts | alle Staff |
| **Locations & Resources** | Standorte, Tische/Coaches, Öffnungszeiten, Blackouts, Slot-Granularität, **QR-Config** | admin / location_mgr |
| **Buchungen** | Buchungskalender (Tag/Woche), **manuelle Buchung** (Telefon/Walk-in), Umbuchung, Storno, Refund | location_mgr |
| **Sessions** | Open Play & Training anlegen/verwalten, Kapazität, Coaches zuordnen, Teilnehmerlisten | location_mgr / coach |
| **Liga** | Ligen/Saisons, Teams/Spieler, Spieltage, **Resultat-Eingabe**, Tabelle | admin |
| **Turniere** | Turniere anlegen, Anmeldungen/Warteliste, **Brackets/Seeding**, Resultate | admin |
| **Events / Leads** | Anfrage-Pipeline (Kanban), Quotes erstellen/justieren, Packages & **Pricing-Rules**, Bestätigung | admin / finance |
| **Finanzen** | Transaktionen, Refunds, Payouts, Umsatz-Reports (pro Standort/Zeitraum), Export | finance |
| **Kunden** | Spieler-/Kundenliste, Buchungshistorie, Consents, **GDPR-Export/Löschung** | admin |
| **Access / QR** | Aktive Pässe, **Door-Logs** (`access_events`), Pass widerrufen, Zutritts-Statistik | location_mgr |
| **Pricing & Promotions** | Preisregeln pro Standort, Peak-Modifier, Rabatte/**Gutscheincodes** | admin / finance |
| **Team & Rollen** | Staff einladen, **RBAC** (Rollen, Standort-Scope) | super_admin |
| **Integrationen** | Payment-Config, E-Mail, **Ocio-Channel** (Phase 3) ein-/ausschalten | super_admin |
| **Einstellungen** | Plattform-/Branding-/Notification-Settings | super_admin |
| **Audit-Log** | Wer hat was wann geändert (sicherheits-/compliance-relevant) | super_admin / finance |

### 15.2 Admin-Design-Prinzipien

- **Schnelligkeit im Tagesgeschäft:** Der Buchungskalender + die manuelle Schnellbuchung sind die meistgenutzten Screens → maximal effizient (Tastatur, Drag-and-Drop, Inline-Edit).
- **Location-Switcher** prominent für Multi-Standort-Betrieb.
- **Sichere Aktionen** (Refund, Löschung, Pass-Widerruf) mit Bestätigung + Audit-Eintrag.
- **Rollen-gefilterte Sicht:** Jeder sieht nur, was er darf — reduziert Fehler und erfüllt Compliance.
- Auch das Admin ist **responsive** (Staff am Empfang nutzt oft Tablet/Smartphone).

---

## 16. Zusammenfassung & nächste Schritte

**Architektur-Kern in drei Sätzen:** Ein **Modular Monolith** in TypeScript mit eigenem Booking-/Liga-/Turnier-/Event-Kern und **PostgreSQL** (Exclusion Constraints gegen Doppelbuchungen), auf **Managed Services** (Stripe/TWINT, Auth, Hosting in EU/CH) für Tempo und Sicherheit. **Ocio** wird nicht zur Launch-Abhängigkeit, sondern über einen Adapter als spätere Distributions-/Community-Schicht vorbereitet. Das Datenmodell trägt Liga/Turnier/Community von Tag 1 — gebaut werden sie phasiert, damit kein Rebuild nötig wird.

**Empfohlene nächste Schritte:**

1. **Architektur freigeben** (dieses Dokument) und offene Punkte klären (Hosting-Region, Payment-Provider final, Team-Setup).
2. **Figma-Prototyp** der zwei Kern-Flows (Tisch-Buchung, Event-Anfrage) + Usability-Test.
3. **Phase 0 starten:** Schema + Infra + Booking-Skeleton mit Exclusion Constraint (das Hauptrisiko zuerst).
4. **TWINT/Stripe** früh technisch verifizieren (CH-spezifisch).
5. **Pilot-Standort(e)** für MVP-Launch festlegen.

> **Wichtigste Botschaft:** Der teuerste Fehler wäre, das Produkt entweder (a) auf einer ungeeigneten SaaS/Ocio-Abhängigkeit aufzubauen oder (b) als unstrukturierten Monolithen ohne Modulgrenzen zu starten. Dieser Plan vermeidet beides: schnell live durch Managed Services, kein Rebuild durch saubere Modul- und Datenarchitektur.

---

*Erstellt als Architektur-Entwurf vor der Implementierung. Kein Code, kein finales Frontend — bewusst. Alle Entscheidungen sind so getroffen, dass sie schnellen Launch und langfristige Skalierung ohne technische Schuld vereinen.*

