# Ping Pong Lounge — Homepage Wireframe (Komposition)

**Version:** 1.0 · **Datum:** 25.05.2026 · **Sprint 1 · Tag 7**
**Grundlage:** Design-System v1.0 + Section-Library (§8) · **noch kein Code, kein finales Frontend**
**Nordstern:** **Playtomic** (booking-first, Aktivität sichtbar) × **Soho House** (dunkel, kuratiert, premium) × moderne Sports-Plattform × Nightlife-Atmosphäre

---

## 0. Leitidee der Homepage

Die Homepage muss in **3 Sekunden** beantworten: *Was ist das, und was kann ich hier tun?* — und dann sofort in eine Aktion führen. Sie ist **booking-first wie Playtomic** (schnelle Buchung + sichtbare Live-Aktivität), aber **eingekleidet wie ein Members' Club** (dunkel, editorial, atmosphärisch — Soho House). Keine Restaurant-/Vereins-Anmutung.

**Die 6 Jobs der Homepage** (alle aus deinem Briefing):

| Job | Wird erfüllt durch |
|---|---|
| Plattform sofort erklären | Hero + „Was suchst du?" (4 Pfade) |
| Open Play sichtbar machen | Dedizierte Open-Play-Sektion weit oben + Live-Capacity |
| Events stark sichtbar machen | Großer, premium „Drink. Eat. Play."-Block (B2B-Margin) |
| Tisch-Buchung einfach machen | Quick-Booking-Bar im Hero + Primär-CTA überall + Sticky-CTA |
| Community-Aktivität zeigen | Open-Play-Plätze, Turniere/Singles Night, Resultate/Ranking |
| Modern & premium wirken | Dark cinematic, League-Spartan-Versalien, Pink-Spotlight, viel Raum |

### Anforderungs-Mapping

| Gewünscht | Kapitel |
|---|---|
| 1. Exakte Section-Reihenfolge | §1 |
| 2. Section-Goals | §2 (pro Sektion) |
| 3. Component-Composition | §2 (pro Sektion) |
| 4. Mobile-Layout-Logik | §2 + §5 |
| 5. Desktop-Layout-Logik | §2 + §5 |
| 6. CTA-Hierarchie | §3 |
| 7. Suggested Imagery | §2 + §6 |
| 8. Interaction-Ideas | §2 + §7 |
| 9. Scroll-Behavior | §8 |
| 10. Sticky-Elemente | §8 |
| 11. Homepage-UX-Logik | §9 |
| 12. Conversion-Logik | §10 |

---

## 1. Exakte Section-Reihenfolge

Alle Sektionen stammen aus der Section-Library (§8 Design-System). Reihenfolge ist conversion-optimiert: erklären → handeln → Vertrauen → abschließen.

```
00  S-Header            (global, sticky)         Orientierung + Top-CTA
01  S-Hero + QuickBook  Hero · BookingQuickBar    "Was ist das" + sofort buchen
02  S-IconQuad          "Was suchst du?"          4 Pfade — Plattform erklären
03  S-OpenPlayStrip     "Open Play diese Woche"   Open Play sichtbar + Community
04  S-EventsFeature     "Drink. Eat. Play."       Events stark sichtbar (B2B)
05  S-CommunityActivity "Diese Woche / Resultate" Community: Turniere + Ranking
06  S-LocationsStrip    "Unsere Locations"        6 Standorte (Glattbrugg 24/7·QR)
07  S-ProofBand         Stats / Warum             Premium-Credibility
08  S-FinalCTA          "Ready to play?"          Abschluss-Conversion
09  S-Footer            (global)                  Navigation, Legal, Newsletter
─   S-StickyCTABar      (nur Mobile)              "Tisch buchen" dauerhaft
```

**Begründung der Reihenfolge:** Erst die wichtigste Aktion (buchen) und das Selbstverständnis (4 Pfade), dann die zwei Umsatz-/Energie-Treiber (Open Play = Frequenz/Community, Events = Marge), danach Social Proof (Community/Resultate) und Standortwahl, schließlich Credibility und ein klarer Schluss-CTA. Jede „Hochpunkt"-Sektion (Open Play, Events) sitzt im oberen Drittel, wo Aufmerksamkeit am höchsten ist.

---

## 2. Section-by-Section

Pro Sektion: **Goal · Components · Mobile · Desktop · Imagery · Interaction.**

---

### 00 · S-Header (global, sticky)

- **Goal:** Orientierung + permanenter Zugang zur Primäraktion; Marke setzen.
- **Components:** `Logo` · `NavItem`×5 (Buchen·Liga·Turniere·Events·Locations) in zentrierter Nav-Pill · `Button/Primary` „Event anfragen" · (Mobile) Hamburger + Logo.
- **Mobile:** Logo links, Hamburger rechts; Nav als Full-Screen-Overlay. Header schlank (56–60 px).
- **Desktop:** Logo links · Nav-Pill zentriert (Pink-Border) · „Event anfragen" rechts. Höhe ~72 px.
- **Imagery:** keine; transparent über dem Hero, wird beim Scrollen zu `surface-850` mit Border.
- **Interaction:** Sticky; beim Hochscrollen einblenden (auto-hide on scroll-down, show on scroll-up). Aktiver Nav-Punkt in Pink.

---

### 01 · S-Hero (Vollbild, feeling-first) ⭐ wichtigster Block

> **Update (Kundenwunsch):** Der Hero ist jetzt **feeling-first** — ein **Vollbild-Hintergrundbild/Video** (fast volle Viewport-Höhe), Headline **im unteren Bereich**, plus ein **Scroll-Indikator nach unten** (Flamingo-Stil). Erst Atmosphäre/Gefühl, dann (beim Scrollen) die Funktion. Die QuickBook-Bar wandert **direkt unter** den Hero (eigene Sektion 01b).

- **Goal:** Zuerst Emotion & Markengefühl (Atmosphäre), dann zum Handeln führen. Immersiver Einstieg statt Formular-zuerst.
- **Components:** `Hero` als Vollbild-Media-Container (Bild **oder** Video) · `Eyebrow` (dünn) · Display-Headline · Subcopy · `CTACluster` (`Button/Primary` „Tisch buchen" + `Button/Secondary` „Open Play") · **`ScrollCue`** (animierter Chevron-down + „Entdecken").
- **Headline:** „PING PONG. DRINKS. COMMUNITY." (League Spartan 900, Versal), **unten** im Bild. „DRINKS." in Pink als Spotlight-Wort.
- **Mobile:** Vollbild-Media (~86 vh); Inhalt unten gestapelt (Eyebrow → Headline → Subcopy → CTAs, **Buttons nicht full-width**); Scroll-Cue zentriert am unteren Rand.
- **Desktop:** Full-bleed Media (~92 vh); Headline gross unten links; Scroll-Cue zentriert unten.
- **Imagery/Video:** *Cinematic Nightlife-Loop/Shot:* Menschen am Tisch in Neon-/Pink-Licht, Bewegung, Drinks. **Dark-Gradient von unten Pflicht** (Headline-Lesbarkeit). Video: kurzer, stummer, loopender MP4/WebM, mit Bild-Fallback (Poster).
- **Interaction:** Scroll-Cue „bobbt" sanft auf/ab; optional sehr langsamer Ken-Burns-Zoom (Bild) bzw. Loop (Video); CTA-Hover = `pink-600`.

### 01b · S-BookingQuickBar (direkt unter dem Hero)

- **Goal:** Nach dem Gefühl sofort die schnelle Buchung anbieten (Playtomic-Move).
- **Components:** `BookingQuickBar` — `Select` Standort · `DatePicker` Datum/Zeit · `Button/Primary` „Verfügbarkeit prüfen".
- **Mobile:** kompakte Karte, gestapelt. **Desktop:** horizontale Leiste, zentriert.

---

### 02 · S-IconQuad — „Was suchst du?"

- **Goal:** Die Plattform in 4 klaren Pfaden erklären und Intent routen.
- **Components:** `SectionHeader` (Eyebrow + H2) · 4× `Card/BookingPath` mit `Icon`: **Tisch buchen · Open Play · Turniere & Liga · Team Events**.
- **Mobile:** 2×2-Grid, je Karte Icon + Titel + 1-Zeiler.
- **Desktop:** 4 nebeneinander (1 Reihe), gleich hoch, Hover-Lift.
- **Imagery:** keine Fotos — Outline-Icons in Creme, Hover-Akzent Pink. Reduziert = premium.
- **Interaction:** Hover hebt Karte + Icon färbt Pink; ganze Karte klickbar (führt zur jeweiligen Seite/Flow).

---

### 03 · S-OpenPlayStrip — „Open Play · diese Woche"  ⭐ Community sichtbar

- **Goal:** Open Play prominent sichtbar machen + lebendige Community zeigen (echte, baldige Sessions mit freien Plätzen = Dringlichkeit & sozialer Beweis).
- **Components:** `SectionHeader` · 3–4× `ListRow/OpenPlay` (Zeit · Standort · `Badge/Capacity` z. B. „12/16" · `Button/Small` „Join") · `Button/Ghost` „Alle Open-Play-Sessions".
- **Mobile:** vertikale Liste (Rows), horizontal scrollbarer Tag-Filter optional; Capacity rechts, Join darunter/rechts.
- **Desktop:** Liste mit klaren Spalten (Zeit | Standort | Level-Dot | Capacity | Join) oder 3 Karten nebeneinander; rechts „Alle ansehen".
- **Imagery:** klein/keine — Fokus auf Daten & Capacity; optional winziges Standort-Thumb.
- **Interaction:** `Badge/Capacity` füllt sich visuell (Restplätze); „Join" → Anmelde-/Anfrage-Flow; Knappheit ehrlich signalisieren („nur noch 4 Plätze").

---

### 04 · S-EventsFeature — „Drink. Eat. Play."  ⭐ Events stark sichtbar

- **Goal:** Den margenstarken B2B-Eventbereich groß und begehrlich zeigen → „Event anfragen".
- **Components:** `SectionHeader` · großes Editorial-Bild · `IconFeatureRow` (Drink · Eat · Play) · kurzer Benefit-Text · Preis-Hinweis („ab CHF … / Person") · `Button/Primary` „Event anfragen" + `Button/Ghost` „Packages ansehen".
- **Mobile:** Bild oben (16:9), darunter Drink-Eat-Play-Icons (3 nebeneinander), Text, CTA full-width.
- **Desktop:** **Split-Layout** — links großes cinematic Bild (Spalten 1–6), rechts Text + Icons + CTA (7–12). Großzügig, viel Raum = premium.
- **Imagery:** *Soho-House-Vibe:* gedeckter Tisch mit Drinks/Food + Tische im Hintergrund, warmes Licht, Gruppenstimmung. Hochwertig, kuratiert.
- **Interaction:** Bild leichter Parallax beim Scroll; Hover auf CTA; optional Mini-Karussell der Event-Typen (Team/Firmen/Geburtstag).

---

### 05 · S-CommunityActivity — „Diese Woche & Resultate"

- **Goal:** Community-Leben & Wettkampf zeigen (Turniere, Singles Night, letzte Gewinner, Ranking) = sozialer Beweis + Sog in Liga/Turniere.
- **Components:** `SectionHeader` · 2–3× `Card/Event` (Singles Night, Open Cup … mit Datum/Standort/Capacity/„Anmelden") · `ResultHighlight` (Gewinner-Karte) · `LeagueRankingTeaser` (Top 3 + „Ganze Rangliste").
- **Mobile:** horizontal scrollbares Karten-Karussell (Events), darunter Ranking-Teaser-Liste.
- **Desktop:** 3 Event-Cards in Reihe + rechts/darunter Ranking-Teaser; ausgewogenes Raster.
- **Imagery:** Event-Cards mit Foto-Thumbs (Turnier-/Spielatmosphäre); Gewinner-Karte mit Pokal/Foto.
- **Interaction:** Karussell-Swipe (Mobile); Hover-Lift; Ranking-Zeilen verlinken in die Liga. **Event-Card-Klick / „Mehr" → Detail-Popup** (`Modal`) mit allen Infos (Datum, Zeit, Standort, Format, Plätze, Startgeld) + **Direkt-Anmeldung**.

---

### 06 · S-LocationsStrip — „Unsere Locations"

- **Goal:** Reichweite & Nähe zeigen; Standortwahl ermöglichen (inkl. Glattbrugg 24/7·QR als USP).
- **Components:** `SectionHeader` · `Card/Location`×6 (Foto · Name · Adresse · „X Tische" · Status-Badge „24/7·QR" wo zutreffend · `Button/Small` „Ansehen") · `Button/Ghost` „Alle Standorte".
- **Mobile:** horizontal scrollbares Karten-Karussell (snap), 1,2 Karten sichtbar.
- **Desktop:** 3×2-Grid aller 6 Standorte.
- **Imagery:** je Location ein cinematic Innenraum-Foto (Neon/Atmosphäre) — Wiedererkennung & Premium.
- **Interaction:** Karussell-Snap; Hover-Lift + Bild-Zoom; „24/7·QR"-Badge hervorgehoben. **Location-Card-Klick / „Mehr" → Detail-Popup** (`Modal`) mit Adresse, Tische, Öffnungszeiten, QR-Zutritt, Angeboten + CTA „Tisch buchen".

---

### 07 · S-ProofBand — Stats / Warum Ping Pong Lounge

- **Goal:** Premium-Credibility & Substanz in einer ruhigen Band (kurz, selbstbewusst).
- **Components:** `SectionHeader` (optional) · 3–4 `Stat`-Blöcke (z. B. „6 Standorte · 60+ Tische · Liga & Turniere · 24/7 in Glattbrugg") **oder** `FeatureChecklist` (Kernnutzen mit pinken Häkchen).
- **Mobile:** 2×2-Stat-Grid.
- **Desktop:** 4 Stats in einer Band (volle Breite, dezenter Hintergrund `surface-850`).
- **Imagery:** keine — typografisch, viel Raum; Zahlen in League Spartan groß.
- **Interaction:** Count-up-Animation der Zahlen beim Einscrollen (dezent).

---

### 08 · S-FinalCTA — „Ready to play?"

- **Goal:** Letzter klarer Conversion-Punkt für unentschlossene Scroller.
- **Components:** `CTACluster` zentriert (`Button/Primary` „Tisch buchen" + `Button/Secondary` „Event anfragen"), kurze Headline.
- **Mobile:** zentriert, CTAs gestapelt full-width; ggf. Pink-Glow-Hintergrund.
- **Desktop:** zentrierte Band mit großem Display-Text + CTA-Paar; optional cinematic Hintergrund mit Overlay.
- **Imagery:** optional dunkles Atmosphäre-Bild mit starkem Overlay, oder reines Anthrazit + Pink-Glow.
- **Interaction:** CTA-Hover; Glow-Pulse.

---

### 09 · S-Footer (global)

- **Goal:** Sekundär-Navigation, Recht, Newsletter, Social, Vertrauen.
- **Components:** Link-Spalten (Buchen/Liga/Turniere/Events/Locations) · `NewsletterSignup` · Legal (Impressum/AGB/Datenschutz) · Social-Icons · Logo.
- **Mobile:** Akkordeon-Spalten gestapelt; Newsletter oben.
- **Desktop:** 4–5 Spalten + Newsletter rechts.
- **Imagery:** keine; dunkelster Hintergrund (`black`), Logo cremefarben.

---

## 3. CTA-Hierarchie

Drei Stufen, konsequent über die ganze Seite — so bleibt klar, was die Hauptaktion ist.

| Stufe | Aktion | Stil | Wo |
|---|---|---|---|
| **Primär** | **Tisch buchen** | `Button/Primary` (Pink-Pill) + Sticky-CTA mobil | Hero, Final-CTA, Sticky-Bar, Header (mobil im Menü) |
| **Sekundär** | **Event anfragen** | `Button/Secondary` (Creme-Outline) | Header (desktop), Hero, Events-Block, Final-CTA |
| **Tertiär** | Open Play „Join" · „Anmelden" · „Ansehen" · „Alle …" | `Button/Small` (Pink) / `Button/Ghost` | Open-Play-, Community-, Locations-Sektion |

**Regeln:**
- **Eine Primäraktion pro Viewport.** Pink markiert immer die *wichtigste* Sache im Sichtfeld — nie zwei konkurrierende Pink-CTAs nebeneinander.
- „Event anfragen" ist bewusst sekundär (Outline), bleibt aber **immer sichtbar** (Header/Hero/Events) — weil es der margenstärkste Pfad ist.
- **Pink-Disziplin („Spotlight, not Wallpaper"):** **Alle Buttons sind Outline** (transparenter Hintergrund, nur der Rand farbig) — Primär = Pink-Rand + Glow, Secondary = Creme-Rand, FAB = dunkle Fläche mit Pink-Rand; Hover füllt nur dezent. **Open-Play „Join" + Live/QR/24-7 = Türkis**; Hero- & Card-Lighting = **Violett** (kein Pink-Nebel). Zielbild: premium urban / esports — Playtomic × Nike × Underground Sports Club.

---

## 4. Responsive-Layout-Logik (Zusammenfassung)

| Sektion | Mobile (375) | Desktop (1280) |
|---|---|---|
| Header | Logo + Hamburger | Logo · Nav-Pill zentriert · CTA rechts |
| Hero | Stack: H → Sub → CTAs → QuickBook-Karte | Foto full-bleed, Text Spalte 1–7, QuickBook-Leiste horizontal |
| Was suchst du? | 2×2 | 4 in Reihe |
| Open Play | vertikale Rows | Spalten-Liste / 3 Karten |
| Drink·Eat·Play | Bild → Icons → Text → CTA (Stack) | Split 6/6 (Bild ↔ Text) |
| Community | Karten-Karussell | 3 Karten + Ranking-Teaser |
| Locations | Karussell (snap) | 3×2-Grid |
| Proof/Stats | 2×2 | 4er-Band |
| Final-CTA | gestapelt, full-width | zentrierte Band |
| Footer | Akkordeon | 4–5 Spalten |

**Grundprinzip:** *Stack auf Mobile → Grid auf Desktop.* Mobile-first entworfen, Desktop ist die Erweiterung — nie umgekehrt.

---

## 5. Suggested Imagery (kuratiert, Soho-House-Niveau)

> **Update — echte, standortgenaue Medien eingebunden.** Quelle: kuratierte Auswahl `00_Website/WEBSITE-AUSWAHL.md` (Profi-DSC-Aufnahmen). In `/assets` (web-optimiert, ~3,8 MB): **Hero-Video** = Oerlikon Best Of C0009, **Hero-Poster** = Flaggschiff-Foto LS_DSC07796, **Location-Bilder standortgenau** (Oerlikon/Langstrasse/Glattbrugg/Basel/Luzern), **Drink·Eat·Play** = Food-Shot, **Event-Bilder** echt. **Einzige Ausnahme: St. Gallen** — kein Material vorhanden (neutraler Platzhalter, neue Aufnahmen nötig).

| Sektion | Bildidee | Stimmung |
|---|---|---|
| Hero | Menschen am Tisch, Neon/Pink-Licht, Bewegungsunschärfe, Drinks im Vordergrund | energetisch, cinematic |
| Drink·Eat·Play | gedeckter Tisch + Lounge im Hintergrund, warmes Licht, Gruppe | premium, einladend |
| Community-Cards | Turnier-/Spielmomente, Jubel, Pokal | lebendig, sozial |
| Locations | je Standort ein atmosphärischer Innenraum (Neon, Tische, Bar) | wiedererkennbar, hochwertig |
| Final-CTA (optional) | dunkles Atmosphäre-Bild, starkes Overlay | fokussiert |

**Bildregeln:** immer **Dark-Gradient-Overlay** über Fotos (Creme-Text lesbar) · echte Lounge-Fotos statt Stock · konsistente Farbtonung (kühl/neon + Pink-Akzent) · feste Aspect-Ratios (Hero 16:9/Vollbild, Cards 4:3, Thumbs 1:1).

---

## 6. Scroll-Behavior & Sticky-Elemente

**Scroll-Behavior:**
- **Reveal-on-scroll:** Sektionen faden/sliden dezent ein (`motion/base 200ms`, ease-out) — premium, nicht verspielt.
- **Hero-Parallax:** Hintergrundbild bewegt sich langsamer als Inhalt (subtil).
- **Lazy-Load** aller Bilder unterhalb des Folds; Hero-Bild priorisiert (LCP).
- **Snap-Scroll** in horizontalen Karussells (Locations, Community-Cards) auf Mobile.
- **Count-up** der Stats beim Eintritt in den Viewport.

**Sticky-Elemente:**
- **Header** sticky (Desktop); auto-hide beim Runter-, einblenden beim Hochscrollen.
- **App-Style Bottom-Nav (nur Mobile)** — fixierte untere Navigationsleiste wie in einer App: Home · Liga · **Buchen** (zentrale, erhöhte Pink-Aktion/FAB) · Events · Orte. Icons einfarbig (Creme), aktiv = Pink. Ersetzt den einzelnen Sticky-CTA und gibt das App-Gefühl; „Buchen" bleibt als FAB der wichtigste Conversion-Hebel.
- (Desktop) optional „nach oben"-Pfeil ab 2 Viewports.

---

## 7. Homepage-UX-Logik

Wie die Seite *denkt*:

1. **3-Sekunden-Klarheit:** Hero erklärt sofort (Headline + 4 Pfade direkt darunter). Kein Rätselraten.
2. **Intent-Routing:** „Was suchst du?" fängt alle Besuchertypen ab (Spontan-Spieler, Liga-Interessierte, Event-Planer) und schickt sie auf den richtigen Pfad.
3. **Aktivität = Lebendigkeit:** Open-Play-Plätze & kommende Turniere zeigen *„hier ist was los"* — wie Playtomic. Eine leere Plattform wirkt tot; echte Sessions/Termine wirken sozial.
4. **Premium durch Reduktion:** dunkel, viel Raum, ein Akzent (Pink), kuratierte Bilder — Soho-House-Gefühl statt überladener Vereins-Seite.
5. **Fortschreitende Tiefe:** oben breite Aktionen (buchen/erkunden), Mitte Beweise (Community/Locations), unten Abschluss (Final-CTA). Der Nutzer wird geführt, nicht überfordert.
6. **Mobile-first-Realität:** die meisten kommen vom Handy → Sticky-CTA + QuickBook + Karussells statt dichter Desktop-Tabellen.

---

## 8. Conversion-Logik

Welche Mechanik welche Conversion treibt:

| Hebel | Mechanik | Conversion-Ziel |
|---|---|---|
| **QuickBook-Bar im Hero** | Standort+Datum+„Verfügbarkeit prüfen" sofort sichtbar | Tisch-Buchung (Playtomic-Prinzip: Buchung above the fold) |
| **Sticky Mobile-CTA** | „Tisch buchen" immer erreichbar | Tisch-Buchung (reduziert Funnel-Verlust) |
| **Open-Play-Capacity** | „12/16 · nur noch 4 Plätze" | Dringlichkeit → Join (Knappheit) |
| **Events-Block + Preis-Hinweis** | „ab CHF …/Person" + „Event anfragen" | B2B-Lead (margenstark) |
| **Community/Resultate** | sozialer Beweis (echte Aktivität) | Vertrauen → Liga/Turnier-Signup |
| **Ein Pink-Fokus/Viewport** | klare visuelle Priorität | weniger Entscheidungs-Reibung |
| **Gast-freundliche Pfade** | kein Login-Zwang zum Erkunden/Anfragen | mehr Top-of-Funnel |
| **Final-CTA** | letzter Abschluss für Scroll-bis-unten | „zweite Chance"-Conversion |

**Mess-Hooks (für später):** Hero-CTA-Klick, QuickBook-Submit, Open-Play-Join, Event-Anfrage-gesendet, Location-Ansehen. Diese Events ab Tag 1 tracken (datenschutzkonform).

---

## 9. ASCII-Wireframes

### 9.1 Mobile (375)

```
┌───────────────────────────┐
│ [PINGP●NG]            ☰    │  Header (sticky, auto-hide)
├───────────────────────────┤
│ ░░ cinematic hero photo ░░ │
│ ░ PING PONG.             ░ │
│ ░ DRINKS. COMMUNITY.     ░ │  01 Hero
│ ░ Spiele spontan, buche… ░ │
│ [   TISCH BUCHEN   ]  ▮pink│  primär
│ [   Open Play       ]      │  sekundär
│ ┌───────────────────────┐ │
│ │ Standort ▾  Datum ▾   │ │  QuickBook
│ │ [ Verfügbarkeit → ]   │ │
│ └───────────────────────┘ │
├───────────────────────────┤
│ ‹ WAS SUCHST DU? ›         │
│ [🏓 Tisch] [👥 Open Play] │  02 IconQuad 2×2
│ [🏆 Liga ] [👔 Events   ] │
├───────────────────────────┤
│ ‹ OPEN PLAY · DIESE WOCHE› │
│ 18:00 Oerlikon  12/16 [Join]│ 03 OpenPlay
│ 19:00 Langstr.   8/16 [Join]│
│ 18:30 Oerlikon  10/16 [Join]│
│ → Alle Sessions            │
├───────────────────────────┤
│ ░ DRINK. EAT. PLAY. ░     │
│ ░ [ event photo ]   ░     │  04 Events ⭐
│ Team- & Firmenevents       │
│ ab CHF 38 / Person         │
│ [  EVENT ANFRAGEN  ]       │
├───────────────────────────┤
│ ‹ DIESE WOCHE ›            │
│ [Singles Night ▸] [Cup ▸]  │  05 Community
│ 🏆 Gewinner: PingPongPhil  │  (Karussell)
│ Rang 1–3 · ganze Liste →   │
├───────────────────────────┤
│ ‹ UNSERE LOCATIONS ›       │
│ [Oerlikon][Glattbrugg 24/7]│  06 Locations
│ → Alle Standorte           │  (snap-scroll)
├───────────────────────────┤
│ 6 Standorte · 60+ Tische   │  07 Proof (2×2)
│ Liga & Turniere · 24/7 QR  │
├───────────────────────────┤
│ READY TO PLAY?             │  08 Final-CTA
│ [ TISCH BUCHEN ] [Event]   │
├───────────────────────────┤
│ Footer (Akkordeon)         │  09 Footer
└───────────────────────────┘
│ [    TISCH BUCHEN    ] ▮▮▮ │  Sticky CTA (mobil)
└───────────────────────────┘
```

### 9.2 Desktop (1280)

```
┌──────────────────────────────────────────────────────────────┐
│ [PINGP●NG]      ( Buchen Liga Turniere Events Locations )  [Event anfragen] │ Header
├──────────────────────────────────────────────────────────────┤
│ ░░░░░░░░░░░░░░░░ full-bleed cinematic hero ░░░░░░░░░░░░░░░░░░░ │
│ PING PONG. DRINKS. COMMUNITY.                                 │ 01 Hero
│ Spiele spontan, buche deinen Tisch, …                         │
│ [ TISCH BUCHEN ]  [ Open Play ]                               │
│ ┌── Standort ▾ ─ Datum ▾ ─ Tische ▾ ─ [ Verfügbarkeit → ] ─┐ │ QuickBook (horizontal)
├──────────────────────────────────────────────────────────────┤
│ WAS SUCHST DU?                                               │
│ [ Tisch ]   [ Open Play ]   [ Liga ]   [ Events ]            │ 02 IconQuad (4er)
├──────────────────────────────────────────────────────────────┤
│ OPEN PLAY · DIESE WOCHE                          Alle ansehen→│
│ 18:00 · Oerlikon · ●Hobby · 12/16 ·············· [ Join ]    │ 03 OpenPlay
│ 19:00 · Langstr. · ●Locker· 8/16 ··············· [ Join ]    │
├──────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────┐  DRINK. EAT. PLAY.              │
│ │   big event photo       │  Team- & Firmenevents mit        │ 04 Events ⭐
│ │   (Spalte 1–6)          │  Ping Pong, Drinks & Food.       │  (Split 6/6)
│ │                         │  [Drink][Eat][Play]              │
│ └─────────────────────────┘  ab CHF 38/P · [ EVENT ANFRAGEN ]│
├──────────────────────────────────────────────────────────────┤
│ DIESE WOCHE                                                  │
│ [Singles Night] [Open Cup] [Fun Night]   │ 🏆 Gewinner + Top-3│ 05 Community
├──────────────────────────────────────────────────────────────┤
│ UNSERE LOCATIONS                                 Alle →      │
│ [Oerlikon] [Langstrasse] [Glattbrugg 24/7·QR]                │ 06 Locations
│ [Basel]    [Luzern]      [St. Gallen]                        │  (3×2 Grid)
├──────────────────────────────────────────────────────────────┤
│   6 Standorte   ·   60+ Tische   ·   Liga & Turniere   ·  24/7│ 07 Proof-Band
├──────────────────────────────────────────────────────────────┤
│            READY TO PLAY?                                     │ 08 Final-CTA
│        [ TISCH BUCHEN ]   [ Event anfragen ]                 │
├──────────────────────────────────────────────────────────────┤
│ Footer (4–5 Spalten + Newsletter)                            │ 09 Footer
└──────────────────────────────────────────────────────────────┘
```

---

## 10. Nächster Schritt

Dieser Wireframe ist Vorlage für die Figma-Frames `Home / Mobile 375` und `Home / Desktop 1280` (siehe Figma-Struktur, Page 05/06). Jede Sektion existiert bereits als Komponente in der Library — der Bau ist **Komposition, kein Neuentwurf**. Begleitend: der gerenderte Wireframe `Ping-Pong-Lounge-Homepage-Wireframe.html` (Mobile/Desktop-Umschalter) als visuelle Referenz.

Danach analog: Buchen (Tag 7), Liga + Turniere (Tag 8), Events + Locations + Content-Modell (Tag 9).

*Wireframe-Komposition auf Basis von Design-System v1.0. Noch kein Code, kein finales Frontend.*

