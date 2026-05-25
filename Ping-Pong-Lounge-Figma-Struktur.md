# Ping Pong Lounge — Figma-Struktur (kopierfertig)

**Zweck:** 1:1-Vorlage zum Aufbau deiner Figma-Datei in Sprint 1. Lege die Pages in dieser Reihenfolge an; baue Frames/Layer wie unten. Naming ist bewusst code-tauglich (spätere Übernahme).

---

## Datei- & Projekt-Organisation (in Figma)

```
Team:    Ping Pong Lounge
└─ Project: PPL Plattform
   ├─ File: PPL — Design System   (Foundations + Components)
   └─ File: PPL — Wireframes       (Wireframes + Content Model + Handoff)
```

> Tipp: Design-System und Wireframes als **zwei Dateien** (verbunden via Team-Library). Hält die Komponenten-Bibliothek sauber und in den Wireframes wiederverwendbar. Wer es simpel mag: alles in **einer** Datei mit den Pages unten.

---

## Pages (Reihenfolge = Sprint-1-Ablauf)

```
00 · Cover & Index
01 · Foundations
02 · Components
03 · Art Direction
04 · Content Model
05 · Wireframes — Mobile
06 · Wireframes — Desktop
07 · Handoff / Ready-to-code
99 · Archive / Explorations
```

---

### Page `00 · Cover & Index`
```
Frame: Cover            (Logo, Projektname, Version, Datum, Status)
Frame: Index            (Inhalt/Navigation der Datei, Legende)
Frame: Changelog        (Was wann geändert — wichtig nach dem "Lock")
```

### Page `01 · Foundations`  → Tag 2–3
```
Frame: Colors
  - Brand-Farben (Swatches)
  - Semantic Tokens: color/primary, color/accent, color/surface,
    color/background, color/text, color/muted, color/border,
    color/success, color/warning, color/error  (+ hover/active)
  - Kontrast-Checks (AA)
Frame: Typography
  - Font-Familien + Fallback
  - Scale: text/display, text/h1…h6, text/lead, text/body,
    text/small, text/caption, text/button, text/overline
  - je: size / line-height / weight / letter-spacing (mobil + desktop)
Frame: Spacing
  - space/4, /8, /12, /16, /24, /32, /48, /64 …
Frame: Grid & Breakpoints
  - Breakpoints: 375 / 768 / 1024 / 1440
  - Spalten (4 / 8 / 12), Gutter, Container-Max, Ränder
Frame: Radius & Elevation
  - radius/sm,md,lg,full · shadow/sm,md,lg
Frame: Iconography
  - Icon-Set, Grössen, Stroke-Regeln
```
> In Figma als **Variables + Styles** anlegen (nicht nur als Bilder), damit Komponenten sie referenzieren.

### Page `02 · Components`  → Tag 4–5
```
Section: Atoms
  Button (Variants: type, size, state)
  IconButton · Icon · Logo
  Input · Textarea · Select · Checkbox · Radio · Toggle · Stepper · DatePicker
  Tag/Badge · Chip · Avatar · PriceDisplay · Link · Divider · Tooltip · Skeleton
Section: Molecules
  FormField · FormGroup · LocationQuickSelect
  Card/Base · Card/Location · Card/EventPackage · Card/Session
  Card/Tournament · Card/BookingPath · Card/Teaser
  CTABlock · PricingLine · AccordionItem · Tabs · Breadcrumb · StepProgress · NavItem
Section: Organisms
  Header · Footer · Hero · StickyCTABar · Section
  LocationGrid · EventPackagesSection · EventPriceCalculator
  InquiryForm · NewsletterSignup · SessionList · TournamentList
  LeagueRankingTeaser · MapBlock · FAQAccordion · CookieConsentBanner · Modal · Toast
```
> Jede Komponente als **Figma Component** mit **Variants** für States. Auto-Layout überall (für responsives Verhalten). Naming: `Category/Name`, Properties z. B. `state=hover`, `size=M`, `type=primary`.

### Page `03 · Art Direction`  → Tag 6
```
Frame: Fotostil (Do / Don't, Beispiele)
Frame: Aspect-Ratios (Hero 16:9 / Card 4:3 / Thumb 1:1 / OG 1200×630 …)
Frame: Bild-Rollen (welcher Bildtyp wo)
Frame: Placeholder-System + Alt-Text-Konventionen
```

### Page `04 · Content Model`  → Tag 9
```
Frame: CMS-Map (Collections als Boxen + Beziehungen)
  Locations (slug, name, address, hours, tables, has_qr, geo, images, desc)
  EventPackages (name, type, base_price, per_person, addons, min/max_pax, duration, inclusions)
  Tournaments (name, type, date, format, capacity, fee, status)
  LigaInfo (season, format, description)
  Pages (title, slug, sections)
  FAQ (question, answer, category)
  News/Events (title, date, body, image)
```

### Page `05 · Wireframes — Mobile`  → Tag 7–9 (mobile-first ZUERST)
```
Frame: Home / Mobile 375
  Section: Hero · LocationQuickSelect · Booking-CTAs
  Section: Teaser (Liga/Turniere/Events) · Open Play heute · Trust · Footer
Frame: Buchen / Mobile 375
  Section: 3 BookingPathCards (Tisch/Open Play/Training) + Erklärung + CTA
Frame: Liga / Mobile 375
  Section: Erklärung · RankingTeaser · Spieltage · Resultate · Beitreten-CTA
Frame: Turniere / Mobile 375
  Section: Formate · TournamentList · Anmeldung-CTA · Resultate
Frame: Events / Mobile 375
  Section: Pakete · EventPriceCalculator · Drink-Eat-Play · InquiryForm
Frame: Locations / Mobile 375           (Übersicht: MapBlock + LocationGrid)
Frame: Location Detail / Mobile 375     (inkl. Glattbrugg: Infos, Hours, QR-Hinweis, CTA)
```

### Page `06 · Wireframes — Desktop`  → Tag 7–9
```
Gleiche 7 Frames als " / Desktop 1440" — dieselben Sektionen, Desktop-Grid.
```

### Page `07 · Handoff / Ready-to-code`  → Tag 10
```
Frame: Komponente → Code-Mapping (Tabelle)
Frame: Token-Export-Plan
Frame: Responsive-Regeln je Breakpoint
Frame: Definition-of-Ready-Checkliste (Status)
Frame: Folder-Structure (Repo-Empfehlung)
```

### Page `99 · Archive / Explorations`
```
Verworfene Ideen / alte Stände — nie löschen, nur hierher schieben.
```

---

## Naming-Conventions (verbindlich)

| Element | Schema | Beispiel |
|---|---|---|
| Komponente | `Category/Name` | `Card/Location` |
| Variant-Property | `prop=value` | `state=hover`, `size=M` |
| Frame (Seite) | `Seite / Breakpoint` | `Home / Mobile 375` |
| Color-Token | `color/role` | `color/primary` |
| Text-Token | `text/role` | `text/h1` |
| Spacing-Token | `space/value` | `space/16` |

**Regeln:** Auto-Layout überall · keine „detached" Komponenten in Wireframes · jede Farbe/Schrift/Abstand kommt aus einem Token (kein Hardcode) · Mobile-Frame zuerst, Desktop abgeleitet.

---

*Diese Struktur entspricht 1:1 dem Komponenten-Inventar und der Folder-Structure aus dem Sprint-1-Tagesplan. Wer sie einhält, kann später jede Figma-Komponente direkt in das gleichnamige Code-File übernehmen.*
