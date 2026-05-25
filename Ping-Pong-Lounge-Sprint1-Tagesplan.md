# Sprint 1 — Tagesplan: Design-System & Struktur

**Version:** 1.0 · **Datum:** 25.05.2026 · **Basis:** Umsetzungsplan v1.0 (Sprint 1)
**Sprint-Typ:** Design- & Struktur-Sprint (**noch kein Code**)
**Setup:** Founder + Claude (AI-assisted) · **Marke:** bereits vorhanden · **Tempo:** Teilzeit, 10 Arbeitssessions über ~3–4 Wochen

---

## 0. Kontext & Arbeitsweise

### 0.1 Ziel von Sprint 1

Am Ende von Sprint 1 steht ein **vollständig durchdachtes, eingefrorenes Design-System + Struktur**, sodass der Bau **sofort und ohne spätere Redesigns** starten kann. Konkret: Design-Tokens, wiederverwendbare Komponenten, alle 6 Schlüssel-Seiten als Wireframes (mobile-first), Content-/CMS-Struktur und eine klare „Ready-to-code"-Freigabe.

**Erfolgskriterium:** Jeder Wireframe besteht **ausschliesslich aus definierten Komponenten und Tokens** — kein Element ist „erfunden". Wenn das stimmt, ist Coding nur noch Umsetzung, kein Gestalten mehr.

### 0.2 Wie die „Tage" zu lesen sind

Da du Teilzeit arbeitest, sind **„Tag 1–10" = 10 fokussierte Arbeitssessions** (je ~3–5 h), verteilt über **~3–4 Wochen** (2–3 Sessions/Woche). Die **Reihenfolge ist fix** (jede Session baut auf der vorigen auf), das Kalenderdatum ist flexibel.

```
Woche 1:  Tag 1, 2, 3        (Foundations)
Woche 2:  Tag 4, 5, 6        (Komponenten + Bildsprache)
Woche 3:  Tag 7, 8, 9        (Wireframes + Content-Modell)
Woche 4:  Tag 10             (Finalisierung & Freigabe)
```

### 0.3 Arbeitsweise Founder ↔ Claude

- **Founder = Entscheider & Asset-Lieferant:** bringt Marke/Inhalte/Fotos/Daten, trifft Geschmacks- und Prioritätsentscheidungen, gibt frei.
- **Claude = Co-Designer & Systematiker:** strukturiert, schlägt Skalen/Token/Komponenten vor, schreibt Specs, prüft Konsistenz, erstellt Wireframe-Strukturen und Dokumentation.
- **Werkzeug:** **Figma** für visuelles Design/Wireframes (Struktur siehe separate Datei `Ping-Pong-Lounge-Figma-Struktur.md`). Claude liefert die inhaltliche/strukturelle Vorlage, du baust/zeichnest sie in Figma nach und entscheidest visuell.

### 0.4 Mapping zu deinen Anforderungen

| Anforderung | Wo |
|---|---|
| 1. Exakter Tagesablauf | §2 |
| 2. Founder-Tasks | §2 (pro Tag) |
| 3. Claude-Tasks | §2 (pro Tag) |
| 4. Outputs pro Tag | §2 (pro Tag) |
| 5. Abhängigkeiten | §1 + §2 |
| 6. Required Assets | §4 (+ pro Tag in §2) |
| 7. Reusable UI Components | §3 |
| 8. Figma-Struktur | §5 + Datei `…Figma-Struktur.md` |
| 9. Folder-Structure | §6 |
| 10. Vor dem Coding finalisieren | §7 (Definition of Ready) |

---

## 1. Tagesablauf — Überblick

| Tag | Fokus | Haupt-Output | Hängt ab von |
|---|---|---|---|
| **1** | Brand-Audit & UI-Direction | UI-Direction-Doc + Asset-Inventar | — |
| **2** | Typografie-System | Type-Scale + Tokens | Tag 1 |
| **3** | Farbe, Spacing & Grid | Color/Spacing/Grid-Tokens | Tag 1–2 |
| **4** | Komponenten — Atoms | Atom-Library (Buttons, Inputs, …) | Tag 2–3 |
| **5** | Komponenten — Molecules/Organisms | Block-Library (Cards, Nav, Hero, …) | Tag 4 |
| **6** | Bildsprache / Art Direction | Image-Guide + Asset-Gap-Liste | Tag 1, 3 |
| **7** | Wireframes: Home + Buchen | 2 Wireframes (mobile+desktop) | Tag 4–5 |
| **8** | Wireframes: Liga + Turniere | 2 Wireframes | Tag 5–7 |
| **9** | Wireframes: Events + Locations + CMS | 2 Wireframes + Content-Modell | Tag 6–8 |
| **10** | Finalisierung & Ready-to-code | Eingefrorenes System + Freigabe | alle |

**Kritischer Pfad:** Foundations (1–3) → Komponenten (4–5) → Wireframes (7–9) → Freigabe (10). Bildsprache (6) läuft parallel und blockiert nichts ausser den finalen Bild-Slots.

---

## 2. Detaillierter Tagesplan

---

### Tag 1 — Brand-Audit & UI-Direction

**Ziel:** Die bestehende Marke vollständig erfassen und in eine klare digitale **UI-Direction** übersetzen (modern sports/community platform — bewusst *nicht* Bar-/Vereins-Look).

**Founder-Tasks**
- Alle Marken-Assets zusammentragen: Logo (alle Formate/Varianten), Brand-Guidelines/CI-PDF, Farbwerte (Hex/Pantone), Schriften (+ Lizenzen für Web!), bestehende Materialien (Flyer, Social, Menü etc.).
- 5–10 Referenzen sammeln, die dir gefallen (andere Sport-/Lifestyle-/Booking-Plattformen) + 2–3 No-Gos.
- Tonalität festlegen (z. B. „energetisch, urban, sozial, hochwertig").

**Claude-Tasks**
- Brand-Audit strukturieren: was ist vorhanden, was fehlt für Web.
- UI-Direction-Dokument erstellen: Designprinzipien, Look-Stossrichtung, Übersetzung Marke → Web, Abgrenzung „kein klassischer Vereins-Look".
- Design-System-Dokument-Gerüst anlegen (Kapitelstruktur für die nächsten Tage).

**Outputs**
- ✅ Asset-Inventar (was da ist / was fehlt)
- ✅ UI-Direction-Doc (Prinzipien + Stossrichtung)
- ✅ Design-System-Doc-Skelett

**Abhängigkeiten:** keine (Start).
**Required Assets:** Logo-Dateien, Brand-Guidelines, Farb-/Schriftangaben, Referenzen.

---

### Tag 2 — Typografie-System

**Ziel:** Ein vollständiges, **mobile-first responsives** Typografie-System auf Basis der Marken-Schrift(en).

**Founder-Tasks**
- Web-Font-Lizenz/Verfügbarkeit bestätigen (eigene Schrift webfähig? sonst nächstgelegene Google-/Open-Font als Fallback wählen).
- Vorschläge zu Schriftgrössen/Hierarchie visuell freigeben.

**Claude-Tasks**
- Modulare Type-Scale vorschlagen (z. B. Ratio 1.2–1.25), mit responsiven Grössen (mobil → desktop).
- Rollen definieren: Display/H1–H6, Body, Lead, Small/Caption, Button-Label, Overline.
- Pro Rolle: Size, Line-Height, Weight, Letter-Spacing → als **Type-Tokens**.
- Accessibility-Regeln (Mindestgrössen, Kontrast, Lesbarkeit).

**Outputs**
- ✅ Typografie-Spec (Scale + Rollen)
- ✅ Type-Tokens (benannt, z. B. `text/h1`, `text/body`)

**Abhängigkeiten:** Tag 1.
**Required Assets:** finale Web-Schrift(en) + Lizenz.

---

### Tag 3 — Farbe, Spacing & Grid

**Ziel:** Farb-, Abstands- und Raster-System festlegen — das Fundament für jede konsistente Seite.

**Founder-Tasks**
- Farbanwendung freigeben (welche Markenfarbe ist Primär-CTA, welche Akzent).
- Bestätigen: mobile-first, welche Breakpoints real relevant (Phone/Tablet/Desktop).

**Claude-Tasks**
- **Color-Tokens** semantisch ableiten: `primary`, `accent`, `surface`, `background`, `text`, `muted`, `border`, `success/warning/error`, Hover/Active-States; Kontrast (WCAG AA) prüfen; optional Dark-Mode-Vorbereitung.
- **Spacing-Scale** (4/8-pt-System: 4,8,12,16,24,32,48,64…).
- **Grid-System**: Breakpoints (z. B. 375 / 768 / 1024 / 1440), Spalten (4/8/12), Gutter, Container-Max-Width, Ränder.
- **Radius- & Elevation/Shadow-Tokens**.

**Outputs**
- ✅ Color-Tokens (semantisch)
- ✅ Spacing-Scale + Radius/Elevation
- ✅ Grid- & Breakpoint-Definition

**Abhängigkeiten:** Tag 1–2.
**Required Assets:** finale Farbwerte.

---

### Tag 4 — Komponenten: Atoms

**Ziel:** Die kleinsten wiederverwendbaren Bausteine definieren — vollständig mit Varianten & States.

**Founder-Tasks**
- Button-Stile & States visuell freigeben (default/hover/active/disabled/loading).
- Icon-Stil entscheiden (eigenes Set vs. Bibliothek wie Lucide/Phosphor).

**Claude-Tasks**
- Atom-Liste spezifizieren (Anatomie, Varianten, States, genutzte Tokens, Do/Don't, A11y) für: Button, Icon, Logo-Usage, Input, Textarea, Select, Checkbox/Radio/Toggle, Stepper (Anzahl), Date-Picker, Tag/Badge, Chip, Avatar, Price-Display, Link, Divider, Tooltip, Skeleton.
- Naming-Convention für Komponenten festlegen (für spätere Code-Übernahme).

**Outputs**
- ✅ Atom-Specs (Doku)
- ✅ Atom-Komponenten in Figma (als Components/Variants)

**Abhängigkeiten:** Tag 2–3 (Tokens).
**Required Assets:** Icon-Set-Entscheidung.

---

### Tag 5 — Komponenten: Molecules & Organisms

**Ziel:** Aus Atoms die wiederkehrenden **Blöcke** bauen, aus denen alle Seiten bestehen.

**Founder-Tasks**
- Durchgehen, welche Blöcke seitenübergreifend wiederkehren (Cards, Hero, CTA-Bar).
- Karten-Inhalte priorisieren (was zeigt eine Location-/Event-/Session-Karte?).

**Claude-Tasks**
- Molecules/Organisms spezifizieren (mit Content-Slots/„Props" — vorausschauend für Code): Form-Field, Card-Basis + Varianten (Location, Event/Package, Open-Play-Session, Tournament, Booking-Pfad, Teaser), CTA-Block, Accordion (FAQ), Tabs, Breadcrumb, Stepper/Progress (Funnel), Pricing-Line (Rechner-Zeile), Header (Desktop-Nav + Mobile-Menü), Footer, Hero, **Sticky-CTA-Bar (mobil)**, Section, Map-Block, Newsletter-Block, Form/Inquiry-Block, Cookie-Banner, Modal, Toast.
- **Komponenten-Map** erstellen: welche Komponente erscheint auf welcher Seite (Grundlage für Wireframe-Konsistenz).

**Outputs**
- ✅ Molecule/Organism-Specs
- ✅ Komponenten-Map (Komponente ↔ Seite)
- ✅ Block-Komponenten in Figma

**Abhängigkeiten:** Tag 4.
**Required Assets:** —

---

### Tag 6 — Bildsprache / Art Direction

**Ziel:** Eine verbindliche **Bild- & Art-Direction**, damit alle Bilder konsistent wirken und das Plattform-Gefühl tragen.

**Founder-Tasks**
- Vorhandene Fotos sichten & beste auswählen (Action am Tisch, Atmosphäre, Menschen, Food/Drink für Drink-Eat-Play, je Location inkl. **Glattbrugg**).
- Foto-Lücken identifizieren (was muss ggf. nachfotografiert werden?).
- Bild-Guidelines aus der Marke beisteuern (falls vorhanden).

**Claude-Tasks**
- Art-Direction-Guide schreiben: Fotostil (Stimmung, Licht, Farbgebung/Treatment), Do/Don't, Menschen vs. Detail, Energie/Authentizität.
- **Aspect-Ratio-System** an Grid koppeln (Hero, Card, Thumbnail, OG/Social).
- Bild-Rollen definieren (welcher Bildtyp wo), Placeholder-Strategie, Alt-Text-Konventionen, Bild-Optimierungsregeln.

**Outputs**
- ✅ Art-Direction-Guide
- ✅ Aspect-Ratio-System
- ✅ Asset-Gap-Liste (welche Bilder fehlen)

**Abhängigkeiten:** Tag 1 (Marke), Tag 3 (Grid für Ratios).
**Required Assets:** vorhandene Fotos je Kategorie/Location.

---

### Tag 7 — Wireframes: Homepage + Buchen

**Ziel:** Die zwei wichtigsten Seiten als **mobile-first Wireframes** (low→mid fidelity), ausschliesslich aus definierten Komponenten.

**Founder-Tasks**
- Inhalts-Priorität der Startseite festlegen (was zuerst, was ist die Haupt-CTA?).
- Buchen-Hub: bestätigen, dass Tisch/Open Play/Training als drei Pfade führen (in Phase 1 als Anfrage-Flow).

**Claude-Tasks**
- **Homepage-Wireframe** (Sektion für Sektion, mobil + desktop): Hero, Location-Quick-Select, Buchen-CTAs, Teaser (Liga/Turniere/Events), „Open Play heute", Vertrauenselemente, Footer — mit Annotationen.
- **Buchen-Wireframe**: Hub mit 3 Pfaden + je Erklärung + Anfrage/Buchen-CTA.
- Konsistenz-Check gegen Komponenten-Map.

**Outputs**
- ✅ Wireframe Homepage (mobil + desktop)
- ✅ Wireframe Buchen (mobil + desktop)

**Abhängigkeiten:** Tag 4–5 (Komponenten).
**Required Assets:** grobe Texte/Claims für Hero & Teaser (Platzhalter ok).

---

### Tag 8 — Wireframes: Liga + Turniere

**Ziel:** Liga- und Turniere-Seiten als Wireframes (in Phase 1 primär informativ + Lead-CTA).

**Founder-Tasks**
- Festlegen, was Phase 1 zeigt: Info + „Interesse"-CTA vs. später transaktional.
- Inhalte/Logik bestätigen (welche Liga-/Turnierformate kommuniziert werden: Singles Night, Cups, Fun).

**Claude-Tasks**
- **Liga-Wireframe**: Erklärung, Rankings-Teaser, Spieltage, Resultate, „Liga beitreten"-CTA.
- **Turniere-Wireframe**: Formate, kommende Turniere (Liste), Anmeldung-CTA, Resultate.
- Wiederverwendung der Card-/Listen-/Tabellen-Komponenten sicherstellen.

**Outputs**
- ✅ Wireframe Liga (mobil + desktop)
- ✅ Wireframe Turniere (mobil + desktop)

**Abhängigkeiten:** Tag 5–7.
**Required Assets:** Liga-/Turnier-Eckdaten/Texte (Platzhalter ok).

---

### Tag 9 — Wireframes: Events + Locations + Content-Modell

**Ziel:** Die letzten zwei Wireframes **und** das CMS-/Content-Modell (kritisch gegen spätere Redesigns).

**Founder-Tasks**
- Bestätigen, dass das Content-Modell zu den realen Daten passt (Locations, Pakete, Preise, Öffnungszeiten).
- Event-Pakete/Add-ons inhaltlich liefern (für Events-Seite + Rechner-Block).

**Claude-Tasks**
- **Events-Wireframe**: Pakete, **Preisrechner-Block** (Inputs + Live-Aufschlüsselung + Anfrage-CTA), Drink-Eat-Play, Team/Firmen.
- **Locations-Wireframe**: Übersicht (Karte/Liste) + Detail-Template (inkl. Glattbrugg), QR vs. Nicht-QR-Hinweis.
- **CMS-Content-Modell** definieren: Collections (Locations, Event-Packages, Tournaments, Liga-Info, Pages, FAQ, News/Events) + Felder je Collection + Beziehungen.

**Outputs**
- ✅ Wireframe Events (mobil + desktop)
- ✅ Wireframe Locations (Übersicht + Detail)
- ✅ CMS-Content-Modell (Collections + Felder)

**Abhängigkeiten:** Tag 6–8.
**Required Assets:** Location-Daten, Event-Paket-/Preisdaten.

---

### Tag 10 — Finalisierung & Ready-to-code

**Ziel:** Alles konsolidieren, einfrieren und freigeben — **„keine Redesigns mehr"**.

**Founder-Tasks**
- Gesamtreview aller Wireframes & Komponenten.
- **Finale Freigabe / Lock** des Design-Systems (Änderungen danach nur bewusst & dokumentiert).

**Claude-Tasks**
- Konsistenz-QA: jeder Wireframe nutzt nur definierte Komponenten/Tokens; responsive Verhalten je Breakpoint dokumentiert; A11y-Check (Kontrast, Tap-Targets, Fokus).
- **Definition-of-Ready-Checkliste** finalisieren (§7).
- Handoff-Paket: Komponente→Code-Mapping, Token-Export-Plan, Folder-Structure-Empfehlung (§6), finale Figma-Struktur (§5).

**Outputs**
- ✅ Eingefrorenes Design-System
- ✅ Handoff-Paket (ready-to-code)
- ✅ Unterschriebene „Ready"-Checkliste

**Abhängigkeiten:** alle.
**Required Assets:** —

---

## 3. Reusable UI Components — vollständiges Inventar

Nach dem **Atomic-Design-Prinzip** (Atoms → Molecules → Organisms → Templates). Jede Komponente wird **einmal** definiert und überall wiederverwendet — das ist der Kern der „keine Redesigns"-Garantie. Die Namen sind bewusst code-tauglich gewählt (spätere 1:1-Übernahme).

### 3.1 Atoms (kleinste Bausteine)

| Komponente | Varianten / States |
|---|---|
| `Button` | primary / secondary / ghost / destructive · S/M/L · default/hover/active/focus/disabled/loading · icon-left/right |
| `IconButton` | dieselben States, nur Icon |
| `Icon` | Set-Stil, Grössen, Stroke |
| `Logo` | full / mark / mono · Clear-Space-Regeln |
| `Input` | label, helper, error, disabled, mit/ohne Icon |
| `Textarea` | wie Input |
| `Select` / `Dropdown` | single, mit Suche (später) |
| `Checkbox` / `Radio` / `Toggle` | states |
| `Stepper` (Number) | für Anzahl/Pax/Dauer |
| `DatePicker` | Datum (Buchung/Event) |
| `Tag` / `Badge` | Status: „Plätze frei", „Ausgebucht", „QR", „Nicht-QR" |
| `Chip` | Filter (aktiv/inaktiv) |
| `Avatar` | Bild/Initialen |
| `PriceDisplay` | Betrag + Währung + /Einheit |
| `Link` | inline / nav |
| `Divider`, `Tooltip`, `Skeleton` | Hilfs-Atoms |

### 3.2 Molecules (zusammengesetzt)

| Komponente | Zweck |
|---|---|
| `FormField` | Label + Input + Helper/Error |
| `FormGroup` / `Fieldset` | mehrere Felder |
| `LocationQuickSelect` | Standortauswahl (Home/Booking) |
| `Card` (Basis) | Grundkarte mit Slots |
| `LocationCard` | Standort-Vorschau |
| `EventPackageCard` | Event-Paket |
| `SessionCard` | Open Play / Training (mit Restplätzen) |
| `TournamentCard` | Turnier-Vorschau |
| `BookingPathCard` | Tisch / Open Play / Training (Buchen-Hub) |
| `TeaserCard` | Liga/Turniere/Events-Teaser |
| `CTABlock` | Heading + Text + Button |
| `PricingLine` | eine Zeile im Preisrechner-Breakdown |
| `AccordionItem` | FAQ |
| `Tabs` | Inhaltswechsel |
| `Breadcrumb` | Navigationspfad |
| `StepProgress` | Fortschritt (Funnel/Rechner) |
| `NavItem` / `MenuLink` | Navigationselement |

### 3.3 Organisms (Seiten-Blöcke)

| Komponente | Zweck |
|---|---|
| `Header` | Desktop-Nav + Mobile-Hamburger-Menü |
| `Footer` | Links, Legal, Newsletter, Socials |
| `Hero` | Varianten: Home, Page-Header |
| `StickyCTABar` | mobiler Sticky-CTA unten („Buchen/Anfragen") |
| `Section` | Section-Header + Content-Slot |
| `LocationGrid` | Liste/Grid von LocationCards |
| `EventPackagesSection` | Pakete-Übersicht |
| `EventPriceCalculator` | Inputs + Live-Breakdown + CTA (zentrales Organism!) |
| `InquiryForm` | Anfrage/Kontakt |
| `NewsletterSignup` | Double-Opt-in |
| `SessionList` | Open-Play-/Training-Liste |
| `TournamentList` | Turnierliste |
| `LeagueRankingTeaser` | Tabelle/Teaser |
| `MapBlock` | Karten-Embed |
| `FAQAccordion` | FAQ-Sektion |
| `CookieConsentBanner` | Consent (revDSG/GDPR) |
| `Modal` / `Dialog` | generisch |
| `Toast` | Benachrichtigung |

### 3.4 Templates (Seiten-Layouts)

`MarketingPageTemplate` · `ListingTemplate` (Liga/Turniere) · `EventsTemplate` · `LocationDetailTemplate` · `LocationsOverviewTemplate`

> **Konsistenz-Regel:** Wenn beim Wireframen (Tag 7–9) ein Element auftaucht, das hier *nicht* gelistet ist, wird es **erst als Komponente definiert** und dann verwendet — nie ad hoc gezeichnet. So bleibt das System geschlossen.

---

## 4. Required Assets — konsolidierte Checkliste

Was du bereitstellen musst, damit Sprint 1 ohne Blocker läuft (vieles hast du dank fertiger Marke schon):

### 4.1 Marke & Design
- [ ] Logo in allen Varianten (SVG: full / mark / mono) + Favicon + App-Icon
- [ ] Brand-Guidelines / CI-Dokument
- [ ] Farbwerte (Hex, ggf. Pantone)
- [ ] Schriften **webfähig** + Lizenznachweis (sonst Fallback-Font wählen)
- [ ] Icon-Set-Entscheidung (eigenes vs. Lucide/Phosphor)

### 4.2 Bilder
- [ ] Hero-Bilder (Stimmung/Action)
- [ ] Fotos je **Location** (inkl. Glattbrugg)
- [ ] Atmosphäre/Menschen, Food/Drink (Drink-Eat-Play)
- [ ] Social-/OG-Bilder
- [ ] Liste fehlender Bilder (Asset-Gap aus Tag 6)

### 4.3 Inhalte & Daten
- [ ] Texte je Seite (Home, About, Liga, Turniere, Open Play, Events) — Platzhalter ok zum Start
- [ ] **Location-Daten**: Adresse, Öffnungszeiten, Anzahl Tische, QR/Nicht-QR, Koordinaten, Beschreibung
- [ ] **Event-Pakete**: Namen, Leistungen, Basispreis, Pro-Person, Add-ons, Min/Max-Pax, Dauer
- [ ] **Preisdaten** Tisch/Open Play/Training (für Rechner & spätere Buchung)
- [ ] Liga-/Turnier-Eckdaten (Formate, Termine)
- [ ] Tonalität / Voice-Notes

### 4.4 Recht (parallel besorgen)
- [ ] Impressum/AGB/Datenschutz-Texte (fachlich prüfen lassen — 🔴)
- [ ] Cookie-/Consent-Anforderungen klären

---

## 5. Figma-Struktur-Empfehlung (Kurzfassung)

Detaillierte, kopierfertige Struktur in separater Datei: **`Ping-Pong-Lounge-Figma-Struktur.md`**. Kurzüberblick der Figma-**Pages**:

```
00 — Cover & Index
01 — Foundations (Tokens: Colors · Typography · Spacing · Grid · Radius · Elevation · Icons)
02 — Components (Atoms · Molecules · Organisms — als Components/Variants)
03 — Art Direction / Imagery
04 — Content Model (CMS-Map)
05 — Wireframes · Mobile (Home · Buchen · Liga · Turniere · Events · Locations+Detail)
06 — Wireframes · Desktop (gleiche Seiten)
07 — Handoff / Ready-to-code
99 — Archive / Explorations
```

**Naming-Convention:** Komponenten als `Category/Name` (z. B. `Card/Location`), Varianten über Properties (`state=hover`, `size=M`). Frames als `Seite / Breakpoint` (z. B. `Home / Mobile 375`). Tokens als Figma Styles + Variables (`color/primary`, `text/h1`, `space/16`).

---

## 6. Folder-Structure-Empfehlung

Drei Ebenen: Figma-Organisation, Asset-/Content-Ablage (jetzt), und die **künftige Code-Repo-Struktur** (damit Design sauber aufs spätere Coding mappt — noch kein Code, nur Struktur).

### 6.1 Asset- & Content-Ablage (auf deinem Rechner / Projektordner)

```
/brand            Logo, CI-Doc, Farb-/Schriftdateien
/fonts            Webfonts + Lizenzen
/images
  /locations      pro Standort (inkl. glattbrugg/)
  /events         Atmosphäre, Food/Drink
  /hero           Hero-Bilder
  /social         OG-/Social-Bilder
/icons            Icon-Set
/content          Inhalte als strukturierte Dateien (md/json)
  locations.*     · events-packages.* · tournaments.* · liga.* · pages.* · faq.*
/exports          Token-Exports aus Figma (JSON/CSS)
```

### 6.2 Künftige Code-Repo-Struktur (Empfehlung, für Sprint 2)

```
/app  (oder /pages)          Routen gemäss Sitemap
/components
  /ui/atoms                  Button, Input, Badge, …
  /ui/molecules              Card-Varianten, FormField, …
  /ui/organisms              Header, Footer, Hero, EventPriceCalculator, …
  /templates                 Seiten-Layouts
/styles
  tokens.*                   Design-Tokens (aus Figma-Export)
  globals.*
/content (oder /data)        CMS-Inhalte / Content-Modell
/lib                         Hilfsfunktionen (z. B. Pricing-Regeln für Rechner)
/public/images               optimierte Bilder
```

**Wichtig:** Die Ordnernamen `atoms/molecules/organisms` spiegeln 1:1 das Komponenten-Inventar (§3). Dadurch ist jede Figma-Komponente später ihr eigenes Code-File am erwartbaren Ort — kein Suchen, keine Umbenennung.

---

## 7. Was vor dem Coding finalisiert sein muss (Definition of Ready)

Diese Liste ist das **Tor zu Sprint 2**. Erst wenn alles ✅ ist, beginnt das Bauen — das verhindert Chaos und Redesigns.

**Design-Tokens**
- [ ] Farb-Tokens final & benannt (inkl. States, WCAG-AA geprüft)
- [ ] Typografie-Scale final (mobil → desktop), alle Rollen
- [ ] Spacing-Scale, Grid/Breakpoints, Radius, Elevation final
- [ ] Tokens exportierbar (JSON/CSS) vorbereitet

**Komponenten**
- [ ] Komplettes Inventar (§3) als Figma-Components mit allen Varianten/States
- [ ] Konsistente, code-taugliche Benennung
- [ ] Komponenten-Map (Komponente ↔ Seite) vollständig

**Wireframes**
- [ ] Alle 6 Seiten (Home, Buchen, Liga, Turniere, Events, Locations+Detail) — mobil **und** desktop
- [ ] Jeder Wireframe nutzt **nur** definierte Komponenten/Tokens
- [ ] Responsive Verhalten je Breakpoint dokumentiert
- [ ] Navigation/IA final (deckt sich mit Sitemap)

**Inhalt & Bild**
- [ ] CMS-Content-Modell (Collections + Felder) eingefroren
- [ ] Art-Direction-Guide + Aspect-Ratios fix; Bilder vorhanden oder Placeholder-Strategie
- [ ] Phase-1-Texte vorhanden (oder klare Platzhalter-Regel)

**Qualität & Setup**
- [ ] A11y-Basics geprüft (Kontrast, Tap-Targets ≥ 44px, Fokus)
- [ ] Folder-/Naming-Conventions vereinbart (Figma + Repo)
- [ ] Tech-Stack bestätigt, damit Komponenten zielgerichtet gebaut werden (Next.js + TS + Tailwind aus dem Architektur-Blueprint)
- [ ] **Founder-Sign-off: „Design eingefroren, keine Redesigns ohne bewusste Entscheidung"**

---

## 8. Übergang zu Sprint 2 (Build)

Nach der Freigabe in Tag 10 startet Sprint 2 (aus dem Umsetzungsplan: Foundation/Setup + erste gebaute Seiten) **ohne Gestaltungsfragen** — es wird nur noch das eingefrorene System in Code übersetzt, in genau der Folder-Struktur aus §6.2. Reihenfolge im Build: Tokens → Atoms → Molecules → Organisms → Templates → Seiten (Home zuerst).

**Parallel-Tipp (blockiert Sprint 1 nicht):** die offenen Fragen aus dem Umsetzungsplan (Ocio-Status, Preis-/Paketdaten, Glattbrugg-Hardware) weiter klären, damit beim Buchungs-Track später nichts wartet.

---

*Sprint-1-Tagesplan auf Basis des Umsetzungsplans. Noch kein Code — reine Design-/Struktur-Planung. „Tag" = Arbeitssession (Teilzeit, ~3–4 Wochen).*

