# Ping Pong Lounge — Design System (Brand → Digital)

**Version:** 1.0 · **Datum:** 25.05.2026 · **Sprint:** 1 (Foundations)
**Quellen:** Original-Logo (cremeweiß auf Schwarz + Anthrazit-Mono) · vollständiger UI-Mockup (6 Seiten)
**Prinzip:** **Marke NICHT neu erfinden** — die bestehende visuelle Sprache in ein skalierbares, token-basiertes System übersetzen.

---

## 0. Grundlage & Quellen

Dieses System kodifiziert die vorhandene Marke 1:1:

- **Pink #FF00C8** — exakt vorgegeben, die Signatur (der „Ball" im Logo). Nicht verändern.
- **Logo** — schwere League-Spartan-Wordmark „PINGPONG", das „O" in PONG ist der pinke Ball; darunter „LOUNGE" dünn & weit gesperrt. Zwei Varianten: Creme-auf-Schwarz (primär) und Anthrazit-Mono.
- **Creme-Weiß & Anthrazit** — visuell aus dem Logo/Mockup abgelesen (siehe §5). *Diese Hex-Werte bitte einmal gegen euer offizielles Brand-Guide gegenprüfen; Pink ist exakt.*
- **UI-Mockup** — liefert die konkrete Bildsprache: pinke Pill-CTAs, Creme auf nahezu Schwarz, cinematic Nightlife-Fotos, Großschrift in Versalien, pinke Kapazitäts-Badges, Level-System mit Farbpunkten, Karten mit dünnen Borders, 6 Standorte (Oerlikon, Langstrasse, Glattbrugg 24/7·QR, Basel, Luzern, St. Gallen).

**Markenstimme (aus Mockup):** „PING PONG. DRINKS. DRINKS. COMMUNITY." — direkt, energetisch, urban. Sport trifft Nightlife trifft Community.

### Anforderungs-Mapping

| Gewünscht | Kapitel |
|---|---|
| 1. UI-Direction-Dokument | §1 |
| 2. Design-System-Skelett | §2 |
| 3. Component-Structure | §3 |
| 4. Typografie-Hierarchie | §4 |
| 5. Color-Token-System | §5 |
| 6. Spacing/Grid-System | §6 |
| 7. Mobile-First-Layout-Regeln | §7 |
| 8. Reusable Section-Structure | §8 |
| 9. Figma-Struktur | §9 |
| 10. UI-Principles | §10 |

---

## 1. UI-Direction-Dokument

### 1.1 Designhaltung in einem Satz

> **Cinematic, dunkel, premium — eine Sport-Plattform mit Nightlife-DNA, in der Pink das Spotlight ist und League Spartan die Stimme.**

### 1.2 Die fünf Gestaltungssäulen

1. **Dark by default.** Hintergründe sind nahezu schwarz/anthrazit. Das ist die Bühne — Fotos und Pink leuchten darauf.
2. **Pink ist Spotlight, nicht Tapete.** Pink = Outline / Glow / Accent / Active-State. **Buttons durchgängig Outline** (transparent, nur Rand farbig) — Pink füllt nie flächig. Türkis trägt Tech/Live (Open Play, QR/24-7), Violett die Atmosphäre. Kein Pink-Nebel, kein Beauty-Look — premium urban/esports.
3. **Heavy trifft Thin.** Der Kontrast aus schwerer League-Spartan-Versalie (Headlines) und dünner, weit gesperrter Schrift (Labels/„LOUNGE"-Stil) ist die typografische Signatur.
4. **Cinematic Imagery.** Echte Fotos aus den Lounges (Neon, Bewegung, Menschen, Drinks) mit dunklem Gradient-Overlay — sie tragen Atmosphäre und Glaubwürdigkeit.
5. **Minimal Chrome, viel Raum.** Wenige Linien, dünne Borders, großzügige Abstände. Die UI tritt zurück, Inhalt und Energie treten vor.

### 1.3 Look-Abgrenzung (was es NICHT ist)

| Ist | Ist nicht |
|---|---|
| Moderne Sports/Booking-Plattform | Klassische Bar-/Restaurant-Website |
| Cinematic, dunkel, premium | Hell, verspielt, clipart-haft |
| Energetisch & fokussiert | Überladen, bunt, viele Akzentfarben |
| Versalien-Headlines, klare Hierarchie | Verspielte Skripte, weiche Pastelltöne |

### 1.4 Stimmung / Mood

Nachtclub-Energie + Sporthallen-Fokus. Referenz-Gefühl: Premium-Sneaker-Drop-Seite × Boutique-Padel/Fitness-Brand × Eventlocation. Schnell, selbstbewusst, sozial.

---

## 2. Design-System-Skelett (Token-Architektur)

Drei Token-Ebenen — so bleibt das System skalierbar und themebar, ohne je Werte hart zu kodieren.

```
1) PRIMITIVE TOKENS   (Rohwerte)        z. B.  pink-500 = #FF00C8 · cream-50 = #F5F1E8
        │
2) SEMANTIC TOKENS    (Bedeutung)       z. B.  color/action = pink-500 · color/text = cream-50
        │                                       surface/app = ink-900 · border/default = #26282E
3) COMPONENT TOKENS   (komponenten-spez.) z. B. button/primary/bg = color/action
                                               badge/capacity/text = color/action
```

**Regel:** Komponenten nutzen **nur** Semantic/Component-Tokens, nie Primitive direkt. Ein späterer Theme-/Kontrast-Wechsel (z. B. heller Admin) ändert nur die Semantic-Schicht.

### 2.1 Token-Kategorien

```
color/      → §5   (brand, surface, text, border, state, level, semantic)
text/       → §4   (font, size, weight, line-height, tracking, transform)
space/      → §6   (4/8-pt-Skala)
size/       → §6   (container, breakpoints, icon-sizes, tap-targets)
radius/     → §6   (sm/md/lg/pill)
elevation/  → §6   (shadows/glows)
motion/     → §10  (duration/easing)
```

### 2.2 Datei-/Code-Abbildung (für Sprint 2)

Tokens werden aus Figma als JSON/CSS exportiert → `styles/tokens.css` (CSS Custom Properties) bzw. Tailwind-Theme. Damit ist „Figma-Wert = Code-Wert" garantiert (kein Drift).

---

## 3. Component-Structure

Nach Atomic Design, gestylt exakt nach Mockup. Jede Komponente wird **einmal** definiert und überall wiederverwendet.

### 3.1 Atoms

| Komponente | Brand-Ausprägung (aus Mockup) |
|---|---|
| `Button/Primary` | **Pink-Pill** (#FF00C8), Versalien, schwarzer/inkfarbener Text, z. B. „TISCH BUCHEN", „ANFRAGE SENDEN" |
| `Button/Secondary` | Transparent, **Creme-Border**, Creme-Text, Versalien (z. B. „EVENT ANFRAGEN" outline) |
| `Button/Small` | Kompakte Pink-Pill für Inline-Aktionen: „JOIN", „ANMELDEN", „ANSEHEN" |
| `Button/Ghost` | Nur Text + Pfeil, z. B. „ALLE EVENTS ANSEHEN" |
| `Icon` | **Einfarbige** Outline-/Line-Icons (dünn) — **nur Creme oder Pink**, kein Mehrfarb/Emoji; Akzent/aktiv = Pink |
| `Tag/Filter` | Pill, Versalien; aktiv = Pink, inaktiv = Creme/Border (z. B. „ALLE · 24/7 · OPEN PLAY") |
| `Badge/Capacity` | Pink Text, z. B. „32/40", „12/16" (freie Plätze) |
| `Badge/Status` | „24/7", „QR-Zutritt", „AUSGEBUCHT" |
| `LevelDot` | Farbpunkt: Locker (blau) · Hobby (grün) · Fortgeschritten (orange) · Competitive (pink) |
| `Input` / `Select` / `Stepper` / `DatePicker` | Dunkles Feld, dünne Border, Creme-Text, Pink-Fokus-Ring |
| `PriceDisplay` | „CHF 1480.–", groß, Creme; Label in Pink/dünn |
| `Avatar` · `Divider` · `Tooltip` · `Skeleton` | Neutral, dunkel |

### 3.2 Molecules

| Komponente | Zweck |
|---|---|
| `Card/Location` | Foto + Name (Versal) + Adresse + „X Tische" + ggf. „24/7·QR" + `Button/Small` ANSEHEN |
| `Card/Event` | Foto-Thumb + Titel + Datum + Standort + `Badge/Capacity` + `Button/Small` ANMELDEN |
| `Card/BookingPath` | Icon + Titel (TISCH BUCHEN/OPEN PLAY/TRAINING) + Kurzbeschreibung + Chevron |
| `Card/Package` | Titel + „ab X Personen" + Chevron |
| `Card/Teaser` | Mini-Event (Singles Night/Cup) mit Datum + Capacity |
| `ListRow/OpenPlay` | Zeit · Standort · `Badge/Capacity` · `Button/Small` JOIN |
| `ListRow/Liga` | Icon + Liga-Name + Beschreibung + Chevron |
| `FormField` | Label (dünn, Versal) + Input + Helper/Error |
| `IconFeature` | Icon + Titel + Untertitel (z. B. DRINK/EAT/PLAY, Event-Typen) |
| `RankingRow` | #, Spieler, Siege, Nied, Punkte |
| `StepItem` | „1. Anmelden → 2. Spiele → 3. Resultate → 4. Ranking" |
| `TimelineItem` | Uhrzeit + Aktivität (Beispiel-Ablauf: 19:30 Apéro …) |
| `AccordionItem` (FAQ) | Frage + „+"/„–" Toggle |
| `NavItem` | Versal, getrackt; aktiv = Pink |

### 3.3 Organisms

| Komponente | Zweck |
|---|---|
| `Header` | Logo links · zentrierte **Nav-Pill** (Pink-Border) · Pink-CTA „EVENT ANFRAGEN" rechts · Mobile: Hamburger |
| `Hero` | Cinematic Foto + Dark-Gradient + schwere Versal-Headline + Subcopy + CTA-Paar |
| `CTACluster` | Gestapelte Buttons (Pink primär + Outline sekundär) |
| `SectionHeader` | Eyebrow (dünn/Pink) + schwere Headline (z. B. „WAS SUCHST DU?") |
| `Grid/Locations` · `Grid/Events` · `Grid/Cards` | Karten-Raster |
| `IconFeatureRow` | Drink-Eat-Play / Event-Typen / Level-System |
| `FeatureChecklist` | Liste mit **pinken Häkchen** (MVP-Features) |
| `OpenPlayList` · `TournamentList` · `LigaFormatsList` | Listen-Sektionen |
| `RankingTable` | Tabelle Rangliste |
| `MatchdayList` | Spieltage (Datum · Standort · Zeit) |
| `EventPriceCalculator` | Inputs (Teilnehmer/Standort/Datum/Package/Extras) → **Geschätzter Preis** → ANFRAGE SENDEN |
| `PackagesList` | Pakete mit „ab X Personen" |
| `FlowTimeline` | Beispiel-Ablauf (Apéro → Ausklang) |
| `FilterBar` | `Tag/Filter`-Reihe (Locations-Filter) |
| `FAQAccordion` · `Footer` · `CookieConsentBanner` · `Modal` · `Toast` | Standard |
| `StickyCTABar` (mobil) | Pink-Primäraktion unten, daumenreichbar |

### 3.4 Templates

`MarketingPage` · `ListingPage` (Liga/Turniere) · `EventsPage` · `LocationsOverview` · `LocationDetail`

> **Geschlossenes System:** Taucht beim Designen ein Element auf, das hier fehlt, wird es **erst als Komponente definiert** — nie ad hoc gestylt.

---

## 4. Typografie-Hierarchie (League Spartan)

**Schrift:** League Spartan (open-source, web-tauglich, auf Google Fonts). Geometrisch, sportlich, premium — passt exakt zum Logo. Gewichte 100–900 verfügbar.

### 4.1 Die typografische Signatur

Der Look lebt vom Kontrast **schwer × dünn**:
- **Schwer (700–900), VERSALIEN, tight tracking** → Display & Headlines (wie „PINGPONG" im Logo, wie „PING PONG. DRINKS. …" im Mockup).
- **Dünn (300), VERSALIEN, weit gesperrt** → Eyebrows/Labels/Overlines (wie „LOUNGE" im Logo).

### 4.2 Body-Schrift — Empfehlung

League Spartan ist eine **Display-Schrift**. Für Headlines, Labels, Buttons, Nav, kurze Texte: perfekt. Für **lange Fließtexte** (FAQ-Antworten, AGB) empfehle ich eine neutrale Companion-Grotesk (**Inter** oder System-Sans) zugunsten der Lesbarkeit. So bleibt der Brand-Look erhalten, ohne Lesbarkeit zu opfern. *(Zur Bestätigung — wenn ihr strikt nur League Spartan wollt, nutzen wir Gewicht 400 für Body und etwas mehr line-height.)*

### 4.3 Type-Scale (mobile → desktop, Ratio ~1.25)

| Token | Rolle | Mobile | Desktop | Weight | Transform | Tracking | Line-Height |
|---|---|---|---|---|---|---|---|
| `text/display` | Hero | 40 px | 80–96 px | 900 | UPPERCASE | -0.02em | 0.95 |
| `text/h1` | Seitentitel | 32 px | 56 px | 800 | UPPERCASE | -0.01em | 1.0 |
| `text/h2` | Sektion | 26 px | 40 px | 800 | UPPERCASE | -0.01em | 1.05 |
| `text/h3` | Subsektion | 21 px | 28 px | 700 | UPPERCASE | 0 | 1.1 |
| `text/h4` | Karten-Titel | 18 px | 22 px | 700 | UPPERCASE | 0 | 1.15 |
| `text/eyebrow` | Label/Overline | 12 px | 13 px | 300 | UPPERCASE | 0.22em | 1.2 |
| `text/body-lg` | Lead | 18 px | 18 px | 400 | none | 0 | 1.5 |
| `text/body` | Fließtext | 16 px | 16 px | 400 | none | 0 | 1.55 |
| `text/small` | Sekundär | 14 px | 14 px | 400 | none | 0 | 1.5 |
| `text/caption` | Meta | 12 px | 12 px | 400 | none | 0.01em | 1.4 |
| `text/button` | Buttons | 15 px | 15 px | 700 | UPPERCASE | 0.04em | 1 |
| `text/nav` | Navigation | 14 px | 14 px | 600 | UPPERCASE | 0.08em | 1 |

### 4.4 Regeln

- **Headlines & Buttons immer VERSAL** (Brand-Signatur). Body in normaler Schreibweise.
- **Eyebrows** (dünn, weit gesperrt) leiten Sektionen ein — das „LOUNGE"-Echo.
- Pro Screen **eine** Display-Headline. Hierarchie über Größe/Gewicht, nicht über viele Farben.
- Mindest-Body 16 px (Mobile-Lesbarkeit). Zeilenlänge ~60–75 Zeichen.

---

## 5. Color-Token-System

### 5.1 Primitive Tokens

**Brand**
| Token | Hex | Quelle |
|---|---|---|
| `pink-500` | **#FF00C8** | exakt (Logo-Ball) |
| `pink-600` (hover/pressed) | #E000B0 | abgeleitet |
| `pink-400` (focus/glow) | #FF3FD6 | abgeleitet |
| `pink-soft` | rgba(255,0,200,0.12) | Tint/Glow-BG |
| `black` | #000000 | Logo-Ground |

**Anthrazit / Neutrals (dunkel)** — *aus Logo/Mockup abgelesen, Brand-Guide bestätigen*
| Token | Hex | Einsatz |
|---|---|---|
| `ink-900` | #0A0A0C | App-Hintergrund |
| `surface-850` | #101114 | Sektions-BG |
| `surface-800` | #15161A | Karten/Panels |
| `surface-750` | #1C1E23 | Elevated / Hover |
| `border-600` | #26282E | Standard-Border |
| `border-500` | #34373F | Hover/Strong-Border |

**Creme / Text** — *abgelesen, bestätigen*
| Token | Hex | Einsatz |
|---|---|---|
| `cream-50` | #F5F1E8 | Primärtext + helles Logo — warmes Off-White (kein reines Weiss; premium) |
| `cream-300` | #B4B2AC | Sekundärtext |
| `grey-500` | #7E8088 | Tertiär/Meta |

**Level-System (aus Mockup)**
| Token | Hex | Level |
|---|---|---|
| `level-locker` | #3FA9FF | Locker (blau) |
| `level-hobby` | #2FD08A | Hobby (grün) |
| `level-fortg` | #FF9F2E | Fortgeschritten (orange) |
| `level-comp` | #FF00C8 | Competitive (pink) |

**Semantic-Feedback** (sparsam): `success #2FD08A` · `warning #FF9F2E` · `error #FF4D5E` · `info #3FA9FF`

**Sekundärfarben — feste Rollen** (mit Pink ein urbanes Neon-Spektrum; **kein** Beauty-Look):

| Token | Hex | Rolle | Einsatz |
|---|---|---|---|
| `turquoise-500` | **#1FD1C4** | **Tech / Movement / Freshness** | Open Play, Live-States, QR & 24/7, aktive Sessions, modernes Tech-Feeling |
| `violet-500` | **#7A3CFF** | **Atmosphäre / Nightlife-Tiefe** | Ambient-Gradients, cinematisches Hero-Lighting, dezentes Card-Lighting, Tiefe |

**Gradient/Glow:** Hero- & Ambient-Lighting nutzen **Violett** (optional mit Türkis-Kante), **nicht** Pink-Nebel. Pink bleibt punktueller Spotlight.

**Glattbrugg / 24-7 — System-Farbe (NICHT global):**

| Token | Hex | Rolle | Einsatz |
|---|---|---|---|
| `green-500` | **#39FF14** | **24/7 · Access · Performance** | Glattbrugg-Identität, QR-Access, aktive Tisch-States, Live-Indikatoren, Automation/Performance-Mode |

Neon-Grün ist **location-/feature-spezifisch** (v. a. Glattbrugg / 24-7), **kein** globaler Plattform-Akzent → starke Standort-Identität + Franchise-Skalierbarkeit. **Nie** Pink und Neon-Grün gleichzeitig gleich dominant auf einem Screen.

### 5.4 Visual Balance (Ziel-Ratio) & Referenzen

**„Accent colors, not color overload."** Das Farbsystem ist ein **kontrolliertes Energiesystem**:

| Anteil | Ebene |
|---|---|
| **~75 %** | Dunkle Neutrals (black / anthrazit / surfaces) — das Fundament |
| **~15 %** | Creme / Typografie / Kontrast |
| **~5 %** | Pink-Akzente |
| **~3 %** | Türkis-Akzente |
| **~2 %** | Violett-Atmosphäre / Neon-Grün-Feature |

**Soll wirken:** controlled · premium · cinematic · sporty · modern · urban · community-focused · tech-driven. **Nicht:** überladene Neon-Gaming-UI, Rainbow-Cyberpunk, Nightclub-Flyer-Chaos, Beauty-/Fashion-Brand, überfeminin, reine Cocktail-Lounge.

**Referenzen / Zielbild:** Playtomic · Nike · premium esports UI · Soho-House-Dunkelheit · cyberpunk sports accents · underground nightlife. **Endgefühl: „Premium urban sports platform."**

### 5.2 Semantic Tokens

| Token | → Primitive | Einsatz |
|---|---|---|
| `color/app-bg` | ink-900 | Seiten-Hintergrund |
| `color/surface` | surface-800 | Karten, Panels |
| `color/surface-raised` | surface-750 | Hover/Elevated |
| `color/text` | cream-50 | Primärtext |
| `color/text-secondary` | cream-300 | Sekundärtext |
| `color/text-muted` | grey-500 | Meta/Disabled |
| `color/border` | border-600 | Linien, Karten-Border |
| `color/action` | pink-500 | Primär-CTA, aktiv, Highlight |
| `color/action-hover` | pink-600 | Hover/Pressed |
| `color/focus` | pink-400 | Fokus-Ring |
| `color/on-action` | black | Text auf Pink (AA, siehe 5.3) |

### 5.3 Farb-Einsatzlogik — „Pink Spotlight, not Wallpaper"

**Dunkle Neutrals (black / anthrazit / dunkle Gradients) sind das Fundament.** Farbe ist Energie, kein Anstrich.

- **Pink #FF00C8 = Energie-Akzent.** Haupt-Einsatz: **Outlines, Hover-States, aktive Navigation, CTA-Akzente, kleine Glows, Badges, UI-Highlights, Active-States.** **Buttons sind durchgängig Outline** (transparenter Hintergrund, nur Rand farbig): Primär = Pink-Rand + Glow · Secondary = Creme-Rand · Live = Türkis-Rand · FAB = dunkle Fläche mit Pink-Rand. Hover füllt nur ganz dezent. **Kein gefülltes Pink als Fläche; nie:** grosse pinke Blöcke, Pink-Nebel, Beauty-/Influencer-Glow.
- **Türkis #1FD1C4 = Tech / Movement / Freshness.** Open Play, Live-States, QR & 24/7, aktive Sessions, modernes Tech-Feeling.
- **Violett #7A3CFF = Atmosphäre / Nightlife-Tiefe.** Ambient-Gradients, cinematisches Hero-Lighting, dezentes Card-Lighting.
- **Kontrast/A11y:** Body = `cream-50` auf `ink-900`/`surface-800` (AA/AAA). Pink-Button-Text = `black` (AA überall). Pink/Türkis nicht für Fließtext. Fokus-Ring immer sichtbar (2 px).

**Zielbild:** premium urban sports platform · esports-inspired UI · cyberpunk sports accents · nightlife — **Playtomic × Nike × Underground Sports Club.** **Nicht:** Fashion-Kampagne, Beauty-Lounge, Cocktail-Brand.

---

## 6. Spacing- & Grid-System

### 6.1 Spacing-Scale (4/8-pt)

| Token | px | Typischer Einsatz |
|---|---|---|
| `space/2` | 2 | Hairline-Abstände |
| `space/4` | 4 | Icon↔Text |
| `space/8` | 8 | innerhalb Komponenten |
| `space/12` | 12 | kompakte Paddings |
| `space/16` | 16 | Standard-Padding, Mobile-Rand |
| `space/24` | 24 | Karten-Padding, Element-Gaps |
| `space/32` | 32 | Block-Abstände |
| `space/48` | 48 | Sektions-Abstand (mobil) |
| `space/64` | 64 | Sektions-Abstand (desktop) |
| `space/96` | 96 | große Sektionssprünge |
| `space/128` | 128 | Hero/Großflächen |

**Vertikaler Rhythmus:** Sektionsabstand `space/48` (mobil) → `space/96` (desktop). Konsistent = ruhiges, premium Bild.

### 6.2 Radius

| Token | px | Einsatz |
|---|---|---|
| `radius/sm` | 8 | Inputs, kleine Elemente |
| `radius/md` | 12 | Karten |
| `radius/lg` | 20 | große Panels, Bild-Container |
| `radius/pill` | 999 | Buttons, Filter-Tags, Nav-Pill, Badges |

> Buttons & Nav als **Pill** (wie im Mockup) — das ist Teil der Brand-Optik. Karten leicht gerundet (12 px), nicht verspielt.

### 6.3 Elevation / Glow

| Token | Wirkung |
|---|---|
| `elevation/card` | sehr dezenter Schatten + 1 px `border-600` (Karten heben sich vom BG ab) |
| `elevation/pop` | stärkerer Schatten für Modals/Dropdowns |
| `glow/pink` | weicher Pink-Schein hinter Schlüssel-CTAs/Hero-Ball (sparsam, nightlife-Akzent) |

### 6.4 Grid & Breakpoints

| Breakpoint | Bereich | Spalten | Gutter | Page-Margin | Container-Max |
|---|---|---|---|---|---|
| **Mobile** | ≥ 375 | 4 | 16 | 16–20 | 100% |
| **Tablet** | ≥ 768 | 8 | 24 | 32 | 720 |
| **Desktop** | ≥ 1024 | 12 | 24 | 40 | 1040 |
| **Wide** | ≥ 1440 | 12 | 32 | auto | 1280 |

- Content-Max-Width **1280 px**, zentriert; Hero/Bildsektionen dürfen **full-bleed** sein (randlos), Inhalt darin im Grid.
- Icon-Größen: `size/icon-sm 16` · `md 20` · `lg 24` · `xl 32`.
- **Tap-Target min. 44×44 px** (Mobile-Pflicht).

---

## 7. Mobile-First-Layout-Regeln

Der Mockup zeigt Desktop — die **Umsetzung beginnt aber bei 375 px** und skaliert hoch. Regeln:

1. **Erst Mobile entwerfen, dann erweitern.** Jede Sektion existiert zuerst als Single-Column-Stack.
2. **Stack → Grid.** Mobile: 1 Spalte. Tablet: 2. Desktop: 3–4 (Karten) bzw. das Mehrspalten-Board des Mockups.
3. **Sticky Bottom-CTA (mobil):** die Primäraktion (z. B. „TISCH BUCHEN") immer daumenreichbar fixiert; Desktop nutzt Header-CTA.
4. **Header kollabiert:** Desktop-Nav-Pill → Mobile-Hamburger; Logo bleibt links.
5. **Cinematic full-bleed Bilder** mit dunklem Gradient-Overlay, damit Creme-Text immer lesbar bleibt (Overlay-Pflicht über Fotos).
6. **Eine Primäraktion pro View.** Sekundäres als Outline/Ghost.
7. **Großzügige vertikale Abstände** (kein „dichtes" Mobile) — Premium-Gefühl.
8. **Touch-Komfort:** Buttons ≥ 44 px, ausreichende Abstände zwischen tappbaren Elementen.
9. **Performance:** Bilder responsive & lazy, Skeleton-Loading statt Spinner; LCP-Bild (Hero) priorisiert.
10. **Konsistente Sektions-Choreografie:** Eyebrow → Headline → Inhalt → CTA (überall gleiche Reihenfolge, siehe §8).

---

## 8. Reusable Section-Structure

Alle 6 Seiten des Mockups bestehen aus einem **begrenzten Set wiederverwendbarer Sektionen**. Jede Sektion folgt derselben Choreografie: **Eyebrow → Headline → Inhalt → (optional) CTA**.

### 8.1 Sektions-Katalog

| Sektion | Aufbau | Verwendet auf |
|---|---|---|
| `S-Header` | Logo · Nav-Pill · Pink-CTA (Mobile: Hamburger) | global |
| `S-Hero` | Full-bleed Foto + Overlay + Display-Headline + Subcopy + CTA-Paar | Home |
| `S-CTACluster` | gestapelte Buttons (Pink + Outline) | Home, diverse |
| `S-IconQuad` | „WAS SUCHST DU?" — 4 Icon-Kacheln | Home |
| `S-EventStrip` | „DIESE WOCHE" — Reihe Mini-Event-Cards + Capacity | Home |
| `S-DrinkEatPlay` | 3 Icon-Features (Drink · Eat · Play) | Home, Events |
| `S-LocationsStrip` | Thumbnail-Reihe + „ALLE ANSEHEN" | Home |
| `S-FeatureChecklist` | Liste mit pinken Häkchen | Home (MVP-Features) |
| `S-BookingPaths` | 3 Pfad-Cards (Tisch/Open Play/Training) + Chevron | Buchen |
| `S-BookingForm` | Standort/Datum/Zeit/Tische + WEITER (Pink) | Buchen |
| `S-OpenPlayList` | Rows: Zeit · Standort · Capacity · JOIN | Buchen |
| `S-TrainingList` | Icon-Rows (Einzel/Gruppe/Anfänger) + Chevron | Buchen |
| `S-FAQ` | Accordion (+/–) | Buchen |
| `S-RankingTable` | Tabs (Rangliste/Spieltage/Resultate) + Tabelle | Liga |
| `S-MatchdayList` | Datum · Standort · Zeit | Liga |
| `S-LigaFormats` | Icon-Rows (Beginner/Open/Team/Corporate Liga) | Liga |
| `S-Steps` | „SO FUNKTIONIERT ES" 1→2→3→4 | Liga |
| `S-TournamentList` | Event-Cards (Foto+Meta+Capacity+ANMELDEN) | Turniere |
| `S-ResultHighlight` | Gewinner/letzte Resultate | Turniere |
| `S-FormatIcons` | Turnier-Formate Icon-Reihe | Turniere |
| `S-EventTypes` | Icon-Reihe (Team/Firmen/Weihnachten/Geburtstag/Corporate) | Events |
| `S-Packages` | Liste „ab X Personen" + Chevron | Events |
| `S-PriceCalculator` | Inputs → Geschätzter Preis → ANFRAGE SENDEN | Events |
| `S-FlowTimeline` | Beispiel-Ablauf (19:30 → 22:30) | Events |
| `S-FilterBar` | Filter-Tags (ALLE/24-7/Open Play/…) | Locations |
| `S-LocationList` | Location-Cards (Foto+Name+Adresse+Tische+ANSEHEN) | Locations |
| `S-Footer` | Navigation, Legal, Newsletter, Socials | global |

### 8.2 Seiten = Komposition aus Sektionen

```
Home      = S-Hero · S-IconQuad · S-EventStrip · S-DrinkEatPlay · S-LocationsStrip · S-FeatureChecklist · S-CTACluster
Buchen    = S-BookingPaths · S-BookingForm · S-OpenPlayList · S-TrainingList · S-FAQ
Liga      = S-RankingTable · S-MatchdayList · S-LigaFormats · S-Steps
Turniere  = S-TournamentList · S-ResultHighlight · S-FormatIcons
Events    = S-EventTypes · S-DrinkEatPlay · S-Packages · S-PriceCalculator · S-FlowTimeline
Locations = S-FilterBar · S-LocationList
(global: S-Header oben, S-Footer unten)
```

**Konsequenz:** Sind diese ~26 Sektionen einmal gebaut, sind **alle Seiten reine Komposition** — neue Seiten ohne neues Design. Genau das macht das System skalierbar.

---

## 9. Figma-Struktur

Die generische Figma-Struktur steht in `Ping-Pong-Lounge-Figma-Struktur.md`. **Brand-spezifische Ergänzungen** für das Foundations-File:

```
01 · Foundations
   Colors    → pink-500 #FF00C8 · ink/surface-Skala · cream-Skala · level-Farben · semantic
   Typography→ League Spartan (100–900) + Companion (Inter), Scale §4.3
   Spacing   → 4/8-pt §6.1 · Radius (Pill für Buttons!) · Elevation + glow/pink
   Grid      → 375/768/1024/1440, 4/8/12 Spalten, Container 1280
   Iconography→ Outline-Set (z. B. Lucide), EINFARBIG nur Creme oder Pink (kein Emoji/Mehrfarb)
02 · Components
   Atoms     → Button/Primary(Pink-Pill), /Secondary(Creme-Outline), /Small(JOIN/ANMELDEN),
               Tag/Filter, Badge/Capacity(Pink), LevelDot(4 Farben), Input(Pink-Focus), …
   Molecules → Card/Location, Card/Event, Card/BookingPath, RankingRow, IconFeature, …
   Organisms → Header(Nav-Pill), Hero, EventPriceCalculator, Footer, StickyCTABar, …
03 · Art Direction → cinematic Nightlife-Fotos, Dark-Gradient-Overlay-Regel, Aspect-Ratios
05/06 · Wireframes → die ~26 Sektionen (§8) als Mobile- & Desktop-Frames
```

**Figma-Variables:** Tokens als Variables anlegen (color/, text/, space/) → 1:1-Export nach Code. Komponenten referenzieren nur Variables.

---

## 10. UI-Principles

Zehn Leitsätze, die jede Designentscheidung prüfen:

1. **Dark is the stage.** Hintergrund tritt zurück, Fotos & Pink leuchten.
2. **Pink is a spotlight, not wallpaper.** Pink nur Outline/Glow/Accent/Active; **alle Buttons Outline** (transparent + farbiger Rand), Pink füllt nie flächig. Türkis = Tech/Live (Open Play, QR/24-7), Violett = Atmosphäre. Kein Pink-Nebel, kein Beauty-Look.
3. **Heavy meets thin.** Schwere Versal-Headline + dünnes, gesperrtes Label = die Stimme der Marke.
4. **The ball is the hero.** Der pinke Kreis ist das Marken-Motiv — als Logo-Element, Loader, Akzent, Aufzählungs-Marker; sparsam & bewusst.
5. **Cinematic, real, credible.** Echte Lounge-Fotos statt Stockware; immer mit Overlay für Lesbarkeit.
6. **One primary action per screen.** Klare Hierarchie; Sekundäres als Outline/Ghost.
7. **Space signals premium.** Großzügige Abstände, wenig Chrome, dünne Linien.
8. **Uppercase with intent.** Headlines/Buttons/Nav in Versalien; Fließtext normal & lesbar.
9. **Mobile-first, thumb-first.** Entwurf bei 375 px; wichtigste Aktion daumenreichbar.
10. **Consistency over cleverness.** Immer dieselben Tokens, Komponenten und die Sektions-Choreografie (Eyebrow → Headline → Inhalt → CTA). Keine Sonderlocken.

### Motion (dezent)

`motion/fast 120ms` · `motion/base 200ms` · `motion/slow 320ms`, easing `ease-out`. Einsatz: Hover-Lift auf Karten, sanftes Fade/Slide bei Sektionen, dezenter Pink-Glow-Pulse am Hero-Ball. **Nie** verspielt oder ablenkend.

---

## 11. Nächster Schritt

Dieses System ist die **Foundation für Sprint 1, Tag 1–6**. Reihenfolge: Tokens (Color/Type/Spacing in Figma anlegen) → Atoms → Molecules → Organisms → die ~26 Sektionen → Seiten-Komposition (Wireframes Tag 7–9). Begleitend der interaktive **Living Style Guide** (`Ping-Pong-Lounge-Design-System.html`) als visuelle Referenz im echten Look.

*Marke nicht neu erfunden, sondern systematisiert. Pink #FF00C8 exakt; Creme/Anthrazit gegen Brand-Guide bestätigen.*

