# Ping Pong Lounge — Umsetzungsplanung & Entwicklungsplan

**Version:** 1.0 · **Datum:** 25.05.2026 · **Basis:** Architektur-Blueprint v1.0
**Zweck:** Konkreter, besprechbarer Entwicklungsplan für ein **founder-led / AI-assisted** Setup
**Noch kein Code** — dies ist reine Planung zur Abstimmung.

---

## 0. Grundannahmen & Setup

Dieser Plan geht **nicht** von einem klassischen Dev-Team aus, sondern von folgender Realität:

- Die neue Website wird primär **vom Founder mit Claude / AI-assisted** gebaut.
- **Saurabh ist nicht der Haupt-Entwickler** — er käme nur ins Spiel, um das **Ocio-Buchungssystem** zu integrieren/bereitzustellen, *falls* wir uns dafür entscheiden.
- Die Entscheidung **Ocio integrieren vs. eigenen Buchungskern bauen** ist **noch offen** und wird in diesem Plan als bewusste Weiche behandelt (siehe §3).
- Externe Entwickler-Unterstützung ist **optional & später** möglich.

Daraus folgt das wichtigste Ordnungsprinzip dieses Dokuments — die **4 Capability-Lanes**.

### 0.1 Die 4 Capability-Lanes (durchgängig verwendet)

Jedes Epic, jede Story und jeder Task ist einer Lane zugeordnet. Das beantwortet sofort die Frage „kann ich das selbst, oder brauche ich Hilfe?".

| Lane | Bedeutung | Wer | Beispiele |
|---|---|---|---|
| 🟢 **A — Selbst baubar** | Founder + Claude/AI können das sicher umsetzen | Du + Claude | Marketing-Seiten, Inhalte, Design, SEO, statische Formulare, Event-Preisrechner (Frontend), Lead-Funnel |
| 🔵 **B — Ocio-Integration** | Nur relevant, wenn Ocio gewählt wird; Anbindung/Embedding | Saurabh / Ocio-Team | Ocio-Buchungswidget/-API einbinden, Datenabgleich |
| 🟠 **C — Braucht echten Entwickler** | Server-State, Geld, Auth, Concurrency, Backend-Logik | Externer Dev (später) | Custom Booking-Core, Payments, Accounts, Admin-Backend, Liga-/Turnier-Engine |
| 🔴 **D — Nicht ohne technisches Review live** | Sicherheits-/Compliance-/geldkritisch | Dev + Security-Review | Live-Zahlungsabwicklung, Kundendaten in DB, QR-Zutrittssicherheit, revDSG/GDPR |

**Wichtig zur Abgrenzung C vs. D:** C heisst „braucht eine:n Entwickler:in zum Bauen". D ist ein **Overlay** obendrauf: „darf nicht in Produktion mit echtem Geld/echten Kundendaten gehen, ohne dass jemand mit Security-/Tech-Kompetenz draufgeschaut hat". Vieles in C ist gleichzeitig D. Man darf D-Dinge mit AI **prototypen** — aber **nicht ungeprüft live** schalten.

### 0.2 Lesehilfe — wo finde ich was?

| Deine Anforderung | Kapitel |
|---|---|
| 1. MVP Scope final | §1 |
| 2. Feature-Liste nach Priorität | §2 |
| 3. Backlog in Epics | §5 |
| 4. User Stories | §6 |
| 5. Technische Tasks | §7 |
| 6. Offene Fragen | §9 |
| 7. Abhängigkeiten | §8 |
| 8. Was zuerst gebaut werden muss | §4 + §10 |
| 9. Was später kommt | §4 |
| 10. Geschätzter Aufwand pro Modul | §11 (Story Points + Personentage) |
| 11. Sprintplanung 6–8 Wochen | §10 |
| Phasen-Trennung (1–7) | §4 (Überblick), §5 (Epics je Phase) |
| Trennung „selbst / Ocio / Dev / Review" | §3 + Lane-Tags überall |

---

## 1. MVP Scope — final

Angepasst an das founder-led/AI-assisted Setup. Der MVP ist **bewusst zweigeteilt**, weil das den Launch beschleunigt und das Hauptrisiko (Buchungskern) entkoppelt:

### 1.1 MVP-Stufe 1 — „Launch-fähige Plattform-Website" (🟢 selbst baubar)

Das, was **du mit Claude in wenigen Wochen live bringen kannst** und das sofort Wert schafft (Sichtbarkeit, Event-Leads, Anfragen):

- Moderne, mobile-first **Plattform-Website** (kein Bar-/Vereins-Look) mit der Hauptnavigation Buchen · Liga · Turniere · Events · Locations.
- **Locations-Seiten** (inkl. Glattbrugg) mit Infos, Öffnungszeiten, Karte.
- **Info-Seiten** zu Liga, Turnieren, Open Play (zunächst erklärend, noch nicht transaktional).
- **Event-Bereich mit Preisrechner** (Frontend-Estimator) + **Anfrageformular** (Lead-Capture per E-Mail) → sofort B2B-Umsatz-Pipeline.
- **Tisch-/Training-Anfrage** als einfacher Request-Flow (E-Mail/Formular, **ohne** Online-Payment) als Brücke, bis der echte Buchungskern steht.
- **Kontakt, Newsletter, Legal** (Impressum, Datenschutz revDSG/GDPR, Cookie-Consent).
- **SEO + Analytics** Basis.

### 1.2 MVP-Stufe 2 — „Transaktionaler Buchungskern" (🟠/🔴 Dev/Review oder 🔵 Ocio)

Das, was **echte Online-Buchung + Bezahlung** ermöglicht — und nach der Build-vs-Buy-Entscheidung gebaut/integriert wird:

- **Tisch buchen (Single/Multi)** online mit Verfügbarkeit + Bezahlung (Stripe/TWINT).
- **Open Play** (Capacity-Sessions) online buchbar.
- **Training** online buchbar.
- **Accounts/Gast-Checkout**, Buchungsbestätigung, Stornierung.
- **Admin-Basis** für Buchungsverwaltung.
- **QR-Zutritt Glattbrugg** (separat, Phase 6).

> **Kernaussage zum MVP:** Stufe 1 ist dein **schneller, eigenständiger Launch** (Wochen, Lane A). Stufe 2 ist der **transaktionale Kern**, der von einer Entscheidung und externer Hilfe abhängt — und der den Stufe-1-Launch **nicht blockieren** darf.

---

## 2. Feature-Liste nach Priorität

Priorisierung: **P0** = MVP Stufe 1 (jetzt, selbst), **P1** = MVP Stufe 2 (transaktionaler Kern), **P2** = Ausbau, **P3** = später/optional. Lane in Klammern.

### P0 — Jetzt, selbst baubar (🟢 Lane A)

1. Projekt-/Tech-Foundation (Framework, Hosting, Deployment) — 🟢
2. Design-System & Brand (mobile-first UI-Kit) — 🟢
3. Startseite / Discovery — 🟢
4. Locations-Übersicht + Detailseiten (inkl. Glattbrugg) — 🟢
5. Info-Seiten Liga / Turniere / Open Play — 🟢
6. Events-Bereich + **Preisrechner** (Frontend) — 🟢
7. **Event-Anfrageformular** (Lead per E-Mail) — 🟢
8. Tisch-/Training-**Anfrage**-Flow (ohne Payment) — 🟢
9. Kontakt + Newsletter — 🟢
10. Legal + Cookie-Consent (revDSG/GDPR) — 🟢🔴 *(Inhalt selbst, Datenschutz-Text fachlich prüfen lassen)*
11. SEO + Analytics + Performance — 🟢

### P1 — Transaktionaler Kern (🟠/🔴 Dev/Review · oder 🔵 Ocio)

12. Build-vs-Buy-Entscheidung Buchungskern — 🟢 *(Entscheidung)* → führt zu 🔵 oder 🟠
13. Datenmodell + Backend-Foundation — 🟠
14. Accounts / Auth / Gast-Checkout — 🟠
15. Booking-Core (Verfügbarkeit, Slots, Holds) — 🟠🔴
16. Payments (Stripe/TWINT, Webhooks) — 🟠🔴
17. Tisch buchen online (Single/Multi) — 🟠🔴 *(oder 🔵 via Ocio)*
18. Buchungsbestätigung + E-Mail — 🟠
19. Admin-Basis (Buchungen, Locations, Resources) — 🟠

### P2 — Ausbau

20. Open Play online (Capacity) — 🟠
21. Training online (Coach-Resource) — 🟠
22. Event-Buchung + Anzahlung (statt nur Anfrage) — 🟠🔴
23. Liga-System (Rankings, Spieltage, Resultate) — 🟠
24. Turnier-System (Anmeldung, Brackets, Resultate) — 🟠
25. Admin-Dashboard voll (Finance, RBAC, Audit) — 🟠

### P3 — Später / optional

26. QR-Zutritt Glattbrugg — 🟠🔴 *(eigene Phase 6, Hardware-abhängig)*
27. Memberships / Wallet / Credits — 🟠
28. Native App — 🟠
29. Ocio als Community-/Distributions-Channel (falls nicht als Kern gewählt) — 🔵
30. Dynamic Pricing / Loyalty / Gamification — 🟠

---

## 3. Build-vs-Buy beim Buchungskern — Entscheidungsrahmen

Diese Entscheidung ist noch offen — hier der Rahmen, um sie sauber zu treffen. Wichtig: Sie betrifft **nur den transaktionalen Buchungskern** (MVP Stufe 2). Die Website (Stufe 1) baust du unabhängig davon mit Claude.

### 3.1 Was sich durch das Setup verschiebt

Im ursprünglichen Architektur-Blueprint war die Empfehlung „eigenen Kern bauen" — das galt für ein **Dev-Team**. **Ohne eigenes Dev-Team verschiebt sich die Rechnung:** Der Buchungskern (Concurrency, Payments, Auth, Kundendaten, QR-Sicherheit) ist genau der Teil, der **mit AI allein und ohne technisches Review riskant** ist (Lane C/D). Für einen AI-assisted Founder wird „kaufen/integrieren" für den Kern dadurch **relativ attraktiver** als für ein finanziertes Team.

### 3.2 Die drei realistischen Wege

| Weg | Was es heisst | Passt, wenn… | Lane |
|---|---|---|---|
| **1. Ocio integrieren** | Buchung läuft über Ocio; Saurabh bindet an | Ocio öffentlich verfügbar wird & funktional passt; du willst keinen eigenen Kern betreiben | 🔵 |
| **2. Anderes Booking-SaaS / Embed** | Bewährtes Buchungs-Widget/SaaS einbetten (z. B. Eversports o. ä.) | Du willst schnell echte Online-Buchung, ohne auf Ocio zu warten | 🔵/🟠 |
| **3. Custom Core mit echtem Dev** | Eigener Kern wie im Blueprint | Du willst volle Hoheit & hast Budget für eine:n Entwickler:in | 🟠🔴 |

### 3.3 Empfehlung für jetzt

> **Entkoppeln & parallel fahren.** Baue **MVP Stufe 1 (Website + Preisrechner + Anfrage-Funnel) sofort selbst mit Claude** — das ist 100 % Lane A und blockiert durch nichts. Für den Buchungskern triffst du die Entscheidung **parallel**, ohne den Launch aufzuhalten:
> - **Kurzfristig** Buchungen über den **Anfrage-/Request-Flow** (Lane A, kein Payment) abwickeln → du verlierst keine Nachfrage.
> - **Entscheidung** über Ocio-Verfügbarkeit klären (mit Saurabh / AGON Kontakt aufnehmen: Ist Ocio live? API? Konditionen? Fit für Tisch-Slots/QR?).
> - **Erst dann** den Online-Payment-Buchungskern via Ocio (🔵), SaaS-Embed (🔵/🟠) oder Custom (🟠🔴) umsetzen.

Konkrete nächste Aktion in dieser Sache: **Ocio-Status verifizieren** (siehe offene Fragen §9, Frage 1). Solange unklar, wird der Online-Buchungskern **nicht** selbst „blind" gebaut — das wäre Lane D ohne Review.

---

## 4. Phasen-Überblick — was zuerst, was später

Deine 7 Phasen, gemappt auf Lanes, Priorität und Reihenfolge-Logik. „Reihenfolge" zeigt, was zwingend zuerst kommt.

| Phase | Inhalt | Priorität | Haupt-Lane | Reihenfolge / Abhängigkeit |
|---|---|---|---|---|
| **Phase 1** | Website + Basisstruktur | P0 | 🟢 A | **Zuerst.** Fundament für alles, keine Abhängigkeit |
| **Phase 2** | Buchungssystem | P1 | 🟠🔴 / 🔵 | Nach Phase 1 + Build-vs-Buy-Entscheidung |
| **Phase 3** | Open Play | P2 | 🟠 | Braucht Booking-Core (Phase 2) |
| **Phase 4** | Events + Preisrechner | P0 (Rechner) / P2 (Buchung) | 🟢 (Rechner) / 🟠 (Buchung) | **Rechner früh** (Lane A, Phase 1-nah); Event-Buchung später |
| **Phase 5** | Liga / Turniere | P2 | 🟠 | Braucht Accounts + Backend (Phase 2) |
| **Phase 6** | QR-Zutritt Glattbrugg | P3 | 🟠🔴 | Braucht Booking-Core + Hardware; security-kritisch |
| **Phase 7** | Admin Dashboard | P1 (Basis) / P2 (voll) | 🟠 | Basis parallel zu Phase 2; Vollausbau später |

### 4.1 Empfohlene reale Reihenfolge (nicht stur 1→7)

Die Phasen-Nummern sind die fachliche Gliederung. Die **bauliche** Reihenfolge ist klüger leicht anders, weil sie Lane A maximal vorzieht und Abhängigkeiten respektiert:

```
1.  Phase 1  — Website + Basisstruktur            🟢  (selbst, sofort)
2.  Phase 4a — Event-Preisrechner + Anfrage       🟢  (selbst, zieht B2B-Umsatz)
3.  ENTSCHEIDUNG — Build vs. Buy Buchungskern      🟢  (Weiche)
4.  Phase 7a — Admin-Basis                         🟠  (parallel zu Buchung nötig)
5.  Phase 2  — Buchungssystem (Tisch)              🟠🔴/🔵
6.  Phase 3  — Open Play                           🟠
7.  Phase 4b — Event-Buchung + Anzahlung           🟠🔴
8.  Phase 5  — Liga / Turniere                     🟠
9.  Phase 6  — QR-Zutritt Glattbrugg               🟠🔴 (security review)
10. Phase 7b — Admin-Dashboard Vollausbau          🟠
```

**Was später kommt (bewusst):** Online-Payment-Buchung, Open Play online, Event-Buchung mit Anzahlung, Liga/Turnier-Engine, QR-Zutritt, voller Admin — alles, was Backend/Dev/Review braucht. Das ist kein Aufschieben aus Bequemlichkeit, sondern Risiko-Disziplin: erst den selbst baubaren Wert heben, dann den Dev-/Review-pflichtigen Kern sauber angehen.

---

## 5. Backlog in Epics

27 Epics über alle 7 Phasen. **SP** = Story Points (Fibonacci, relativ). **PT** = geschätzte Personentage (🟢 = Founder-Tage mit Claude; 🟠/🔵/🔴 = Entwickler-Tage). Ranges spiegeln Unsicherheit wider.

### 5.1 Epic-Katalog (Übersicht)

| ID | Epic | Phase | Lane | Prio | SP | PT | Abhängig von |
|---|---|---|---|---|---|---|---|
| **E1** | Projekt- & Tech-Foundation | 1 | 🟢 A | P0 | 8 | 3–4 | — |
| **E2** | Design-System & Brand (mobile-first) | 1 | 🟢 A | P0 | 13 | 4–5 | E1 |
| **E3** | Public-/Marketing-Seiten | 1 | 🟢 A | P0 | 21 | 7–9 | E2 |
| **E4** | Locations (Übersicht + Detail, inkl. Glattbrugg) | 1 | 🟢 A | P0 | 8 | 3 | E2 |
| **E5** | Content, SEO, Analytics, Performance | 1 | 🟢 A | P0 | 8 | 3 | E3 |
| **E6** | Lead-/Anfrage-Funnel (Kontakt, Newsletter, Tisch/Training-Anfrage o. Payment) | 1 | 🟢 A | P0 | 8 | 3 | E2 |
| **E7** | Legal & Consent (revDSG/GDPR, Cookie-Banner) | 1 | 🟢🔴 | P0 | 5 | 2 | E3 |
| **E8** | Event-Preisrechner (Frontend-Estimator + Packages) | 4a | 🟢 A | P0 | 13 | 5 | E2 |
| **E9** | Event-Anfrage / Lead-Management (Frontend) | 4a | 🟢 A | P0 | 5 | 2 | E6, E8 |
| **E10** | Build-vs-Buy-Entscheidung & Booking-Spec | 2 | 🟢 A + Review | P1 | 5 | 2 | — |
| **E11** | Backend-Foundation & Datenmodell | 2 | 🟠 C | P1 | 21 | 8–10 | E10 |
| **E12** | Accounts / Auth / Gast-Checkout | 2 | 🟠 C | P1 | 13 | 5–7 | E11 |
| **E13** | Booking-Core (Verfügbarkeit, Slots, Holds, Concurrency) | 2 | 🟠🔴 | P1 | 34 | 12–15 | E11 |
| **E14** | Payments (Stripe/TWINT, Webhooks, idempotent) | 2 | 🟠🔴 | P1 | 21 | 8–10 | E13 |
| **E15** | Tisch buchen online (Single/Multi) — Flow & UI | 2 | 🟠🔴 / 🟢(UI) | P1 | 13 | 5–7 | E13, E14 |
| **E16** | **ALT:** Ocio-Integration (statt E11–E15, falls gewählt) | 2 | 🔵 B | P1 | 21 | Saurabh/Ocio | E10 |
| **E17** | Buchungsbestätigung + E-Mail + Stornierung | 2 | 🟠 C | P1 | 8 | 3–4 | E15 |
| **E18** | Admin-Basis (Locations/Resources, Buchungen, manuelle Buchung) | 7a | 🟠 C | P1 | 21 | 8–10 | E11 |
| **E19** | Open Play online (Capacity-Sessions) | 3 | 🟠 C | P2 | 21 | 8 | E13, E14 |
| **E20** | Event-Buchung + Anzahlung (Anfrage → Booking+Payment) | 4b | 🟠🔴 | P2 | 13 | 5–6 | E14, E8 |
| **E21** | Liga-System (Memberships, Spieltage, Resultate, Rankings) | 5 | 🟠 C | P2 | 34 | 12–15 | E11, E12 |
| **E22** | Turnier-System (Anmeldung, Brackets, Resultate) | 5 | 🟠 C | P2 | 21 | 8–10 | E11, E12, E14 |
| **E23** | QR-Token-System & Verifikation (Glattbrugg) | 6 | 🟠🔴 | P3 | 21 | 8–10 | E13 |
| **E24** | Door-/Access-Hardware-Integration (Glattbrugg) | 6 | 🟠🔴 | P3 | 13 | 5–8 | E23 |
| **E25** | Admin-Dashboard Vollausbau (Finance, Liga/Turnier, Pricing, RBAC, Audit, GDPR) | 7b | 🟠 C | P2 | 34 | 12–15 | E18, E21, E22, E14 |
| **E26** | Security & Compliance Hardening | übergreifend | 🔴 D | P1+ | 13 | 5–8 + Review | E14 |
| **E27** | Observability / Ops / Backups / CI-CD | übergreifend | 🟠 C | P1+ | 8 | 3–5 | E11 |

> **Wichtig zu E16 (Ocio):** E16 ist eine **Alternative** zu E11–E15, kein Add-on. Wird der Ocio-Weg gewählt, ersetzt E16 weitgehend den Custom-Booking-Core (E13–E15) und reduziert E11 (Backend) deutlich — Accounts/Datenabgleich bleiben aber relevant. Entscheidung in E10.

### 5.2 Epics nach Phase (Kurzbeschreibung)

**Phase 1 — Website + Basisstruktur** (🟢 komplett selbst baubar)
E1 Repo/Hosting/Framework-Setup, Deployment-Pipeline. · E2 Mobile-first Design-System (Tokens, Komponenten, Brand). · E3 Alle Public-Seiten (Home, Buchen-Hub-Info, Liga-Info, Turniere-Info, Events-Info, About, Kontakt). · E4 Locations-Übersicht + Detailseiten inkl. **Glattbrugg** (Öffnungszeiten, Karte, QR-Hinweis als Info). · E5 Inhalte, SEO, Analytics, Performance. · E6 Lead-Funnel: Kontakt, Newsletter, **Tisch-/Training-Anfrage ohne Payment** (Brücke). · E7 Legal-Seiten + Cookie-Consent (Text fachlich prüfen lassen → 🔴-Anteil).

**Phase 4a — Events-Preisrechner (früh vorgezogen, 🟢)**
E8 Interaktiver **Event-Preisrechner** (Package + Pax + Dauer + Add-ons → Live-Estimate, Frontend-Regeln). · E9 Anfrage-/Lead-Management-Frontend (Estimate → Anfrage absenden, Bestätigungsmail).

**Phase 2 — Buchungssystem** (🟠🔴 / 🔵)
E10 **Build-vs-Buy-Entscheidung** + Booking-Spezifikation. · E11 Backend-Foundation + Datenmodell. · E12 Accounts/Auth/Gast-Checkout. · E13 **Booking-Core** (Verfügbarkeit, Slots, Holds, Concurrency — Herzstück, security-/korrektheitskritisch). · E14 **Payments** (Stripe/TWINT, Webhooks, idempotent). · E15 Tisch-Buchungs-Flow online. · E16 **ALT: Ocio-Integration**. · E17 Bestätigung/E-Mail/Storno.

**Phase 7a — Admin-Basis** (🟠, parallel zu Phase 2 nötig)
E18 Minimal-Admin: Locations/Resources pflegen, Buchungen sehen, manuell buchen, stornieren.

**Phase 3 — Open Play** (🟠)
E19 Capacity-basierte Open-Play-Sessions online buchbar (baut auf Booking-Core).

**Phase 4b — Event-Buchung** (🟠🔴)
E20 Vom Anfrage-Flow zur echten Event-Buchung mit Anzahlung/Payment.

**Phase 5 — Liga / Turniere** (🟠)
E21 Liga-Engine (Beitritt, Spieltage, Resultate, Rankings). · E22 Turnier-Engine (Anmeldung, Seeding/Brackets, Resultate).

**Phase 6 — QR-Zutritt Glattbrugg** (🟠🔴, security-kritisch)
E23 QR-Token-Erzeugung + offline-fähige Verifikation. · E24 Anbindung an die **Zutritts-Hardware in Glattbrugg** (hardware-abhängig).

**Phase 7b — Admin Vollausbau** (🟠)
E25 Voller Admin: Finanzen, Liga-/Turnier-Verwaltung, Pricing-Rules, RBAC location-scoped, Audit-Log, GDPR-Tools.

**Übergreifend**
E26 Security-/Compliance-Hardening (🔴, vor jedem Live-Gang mit Geld/Daten). · E27 Observability, Backups, CI/CD (🟠).

---

## 6. User Stories

Format: **Als** [Rolle] **möchte ich** [Ziel], **damit** [Nutzen]. Mit Akzeptanzkriterien (AK), Lane und SP. Detailliert für das **6–8-Wochen-Fenster** (Phase 1 + Phase 4a + Start Phase 2), zusammengefasst für spätere Phasen.

### Phase 1 — Website + Basisstruktur (🟢)

**E1 — Projekt- & Tech-Foundation**
- **US-E1-1** (🟢, SP 3) Als Founder möchte ich ein Projekt-Setup mit Framework, Repo und Hosting, damit ich sofort entwickeln und deployen kann. *AK:* Repo angelegt; Next.js+TS lokal lauffähig; erstes Deploy live unter Test-URL.
- **US-E1-2** (🟢, SP 3) Als Founder möchte ich automatisches Deployment bei jedem Commit, damit Änderungen ohne manuelle Schritte live gehen. *AK:* Push → automatischer Build+Deploy; Preview-URL für Branches.
- **US-E1-3** (🟢, SP 2) Als Founder möchte ich eine Domain/Subdomain + HTTPS, damit die Seite professionell erreichbar ist. *AK:* Domain verbunden; SSL aktiv; www→non-www Redirect.

**E2 — Design-System & Brand**
- **US-E2-1** (🟢, SP 5) Als Founder möchte ich ein mobile-first Design-System (Farben, Typo, Spacing, Buttons), damit alle Seiten konsistent und modern aussehen. *AK:* Design-Tokens definiert; Kernkomponenten (Button, Card, Nav, Input) vorhanden; auf Mobile getestet.
- **US-E2-2** (🟢, SP 5) Als Besucher möchte ich eine klare, moderne Navigation (Buchen·Liga·Turniere·Events·Locations), damit ich mich sofort zurechtfinde. *AK:* Responsive Header + Mobile-Menü; Sticky CTA „Buchen/Anfragen"; Footer mit Legal-Links.
- **US-E2-3** (🟢, SP 3) Als Besucher möchte ich, dass die Seite sich nicht wie eine Bar-/Vereins-Website anfühlt, sondern wie eine moderne Sports-Plattform, damit die Marke stark wirkt. *AK:* Brand-Look abgenommen; Hero/Discovery-Stil energetisch, klar.

**E3 — Public-/Marketing-Seiten**
- **US-E3-1** (🟢, SP 5) Als Besucher möchte ich eine Startseite, die sofort zeigt, was die Ping Pong Lounge ist und wie ich buche/anfrage. *AK:* Hero + Standort-Quick-Select + CTAs zu Buchen/Events; Sektionen Liga/Turniere/Events-Teaser.
- **US-E3-2** (🟢, SP 3) Als Besucher möchte ich Info-Seiten zu Liga und Turnieren, damit ich verstehe, wie ich teilnehmen kann. *AK:* /liga + /turniere Info-Seiten mit Erklärung + „interessiert?"-CTA (Lead).
- **US-E3-3** (🟢, SP 3) Als Besucher möchte ich eine Open-Play-Infoseite, damit ich weiss, was Open Play ist und wann es stattfindet. *AK:* /buchen/open-play Infoseite (Zeiten/Konzept), CTA Anfrage.
- **US-E3-4** (🟢, SP 3) Als Besucher möchte ich eine Über-uns- und Kontaktseite, damit ich Vertrauen fasse und Kontakt aufnehmen kann. *AK:* /about + /kontakt live.
- **US-E3-5** (🟢, SP 5) Als Besucher möchte ich einen Buchen-Hub, der die drei Buchungsarten (Tisch/Open Play/Training) erklärt und in den passenden (Anfrage-)Flow leitet. *AK:* /buchen Übersicht mit 3 Pfaden.

**E4 — Locations**
- **US-E4-1** (🟢, SP 3) Als Besucher möchte ich eine Locations-Übersicht, damit ich den passenden Standort finde. *AK:* Liste/Karte aller Standorte; Filter/Anzeige QR vs. Nicht-QR.
- **US-E4-2** (🟢, SP 3) Als Besucher möchte ich eine Standort-Detailseite (inkl. **Glattbrugg**), damit ich Öffnungszeiten, Anfahrt und Angebot sehe. *AK:* /locations/[slug] mit Infos, Karte, Öffnungszeiten, Buchen/Anfrage-CTA; Glattbrugg gepflegt.
- **US-E4-3** (🟢, SP 2) Als Founder möchte ich Standortdaten leicht pflegen können, damit neue Standorte schnell ergänzt sind. *AK:* Standortdaten zentral (Daten-Datei/CMS), kein Code-Edit pro Standort nötig.

**E5 — Content, SEO, Analytics**
- **US-E5-1** (🟢, SP 3) Als Besucher möchte ich, dass die Seite bei Google gut auffindbar ist. *AK:* Meta-Tags, OpenGraph, sitemap.xml, robots.txt; Lighthouse-SEO > 90.
- **US-E5-2** (🟢, SP 2) Als Founder möchte ich Besucher-Statistiken, damit ich Conversion messen kann. *AK:* Analytics (datenschutzkonform) eingebunden; Key-Events (Anfrage gesendet) getrackt.
- **US-E5-3** (🟢, SP 3) Als Besucher möchte ich schnelle Ladezeiten auf dem Handy. *AK:* Lighthouse-Performance > 85 mobil; Bilder optimiert; Skeleton/Lazy-Load.

**E6 — Lead-/Anfrage-Funnel**
- **US-E6-1** (🟢, SP 3) Als Besucher möchte ich einen Tisch/Training **anfragen** können (ohne sofortige Online-Zahlung), damit ich auch vor dem fertigen Buchungssystem reservieren kann. *AK:* Formular (Standort, Datum/Zeit, Anliegen) → E-Mail an Lounge + Bestätigung an Besucher.
- **US-E6-2** (🟢, SP 2) Als Founder möchte ich Anfragen zuverlässig per E-Mail erhalten, damit keine Nachfrage verloren geht. *AK:* Zustell-sicherer Mail-Versand (Service), Spam-Schutz (Honeypot/Captcha).
- **US-E6-3** (🟢, SP 2) Als Besucher möchte ich einen Newsletter abonnieren, damit ich über Events/Turniere informiert bleibe. *AK:* Double-Opt-in, Consent gespeichert.

**E7 — Legal & Consent**
- **US-E7-1** (🟢🔴, SP 3) Als Betreiber möchte ich Impressum, AGB und Datenschutzerklärung, damit die Seite revDSG/GDPR-konform ist. *AK:* Seiten vorhanden; **Datenschutztext fachlich geprüft** (Anwalt/Vorlage) — 🔴-Review-Punkt.
- **US-E7-2** (🟢🔴, SP 2) Als Besucher möchte ich eine Cookie-/Consent-Auswahl, damit meine Daten nur mit Zustimmung verarbeitet werden. *AK:* Consent-Banner; Analytics erst nach Zustimmung; Widerruf möglich.

### Phase 4a — Event-Preisrechner (🟢, früh)

**E8 — Event-Preisrechner**
- **US-E8-1** (🟢, SP 5) Als Firmenkunde möchte ich Event-Pakete (Team Event, Firmenfeier, Drink-Eat-Play) sehen, damit ich das passende wähle. *AK:* Packages-Seite mit Inhalten/Leistungen.
- **US-E8-2** (🟢, SP 5) Als Firmenkunde möchte ich Personenzahl, Datum, Dauer und Add-ons eingeben und **sofort einen Preis-Estimate** sehen, damit ich Planungssicherheit habe. *AK:* Live-Berechnung (Basis + Pax×Preis + Add-ons + Zeitzuschlag − Rabatt); Regeln zentral konfigurierbar.
- **US-E8-3** (🟢, SP 3) Als Founder möchte ich die Preisregeln leicht anpassen können, damit ich ohne Code Preise ändere. *AK:* Regeln in Konfig-Datei/CMS; Änderung ohne Deploy-Code-Edit.

**E9 — Event-Anfrage / Lead-Management**
- **US-E9-1** (🟢, SP 3) Als Firmenkunde möchte ich aus dem Estimate heraus eine Anfrage absenden, damit ich ein Angebot bekomme. *AK:* Estimate + Kontaktdaten → Anfrage-Mail mit allen Eckdaten; Bestätigung an Kunde.
- **US-E9-2** (🟢, SP 2) Als Founder möchte ich alle Eckdaten der Anfrage strukturiert erhalten, damit ich schnell ein Angebot erstellen kann. *AK:* Mail enthält Package, Pax, Datum, Add-ons, Estimate, Kontakt.

### Phase 2 — Start: Entscheidung & Fundament

**E10 — Build-vs-Buy-Entscheidung & Booking-Spec**
- **US-E10-1** (🟢, SP 2) Als Founder möchte ich den Ocio-Status klären (verfügbar? API? Konditionen? Fit?), damit ich Build-vs-Buy entscheiden kann. *AK:* Kontakt mit AGON/Saurabh; schriftliche Antwort zu Verfügbarkeit/API/Preis/Funktionsumfang.
- **US-E10-2** (🟢+Review, SP 3) Als Founder möchte ich eine schriftliche Booking-Spezifikation (Buchungsarten, Slots, Preise, Storno-Regeln, Datenfelder), damit ein Dev oder Ocio sauber umsetzen kann. *AK:* 2–4-seitige Spec; von technisch versierter Person gegengelesen.

**E11 — Backend-Foundation & Datenmodell** *(Custom-Pfad; bei Ocio stark reduziert)*
- **US-E11-1** (🟠, SP 8) Als System möchte ich ein Datenmodell für Locations, Resources, Bookings, Users, damit Buchungen strukturiert gespeichert werden. *AK:* DB-Schema migriert; Kern-Entities vorhanden.
- **US-E11-2** (🟠, SP 8) Als System möchte ich eine API-Grundstruktur, damit Frontend & Admin Daten sicher lesen/schreiben. *AK:* Auth-geschützte API; Validierung; Fehler-Contracts.
- **US-E11-3** (🟠, SP 5) Als Betreiber möchte ich, dass das Backend in EU/CH gehostet ist, damit revDSG/GDPR-Datenresidenz erfüllt ist. *AK:* Hosting-Region EU/CH; DPA geprüft.

> *Hinweis: E12–E27 sind in diesem Detailgrad **nicht** Teil des 6–8-Wochen-Fensters und daher bewusst kompakter gehalten — sie werden vor ihrem jeweiligen Sprint ausdetailliert.*

### Spätere Phasen — zusammengefasste Stories

**E12 Accounts/Auth** (🟠): Registrierung/Login (Magic-Link/Social/Passkey), Gast-Checkout, Profil, Passwort-/Account-Recovery, MFA für Admin.
**E13 Booking-Core** (🟠🔴): Verfügbarkeit live berechnen, Slot-Auswahl, Multi-Table, Redis-Holds, Postgres-Exclusion-Constraint gegen Doppelbuchung, Status-Maschine.
**E14 Payments** (🟠🔴): Stripe-PaymentIntent serverseitig, TWINT, Webhook-Verarbeitung idempotent, Refunds, Beleg/Quittung.
**E15 Tisch buchen online** (🟠🔴/🟢): kompletter Buchungs-Flow mit Live-Preis, Hold, Zahlung, Bestätigung.
**E16 Ocio (ALT)** (🔵): Ocio-Widget/-API einbinden, Verfügbarkeits-/Buchungs-Sync, `source='ocio'`, SSO/Datenabgleich.
**E17 Bestätigung/Storno** (🟠): Confirmation-Mail, Buchungsübersicht, Stornierung mit Regeln/Refund.
**E18 Admin-Basis** (🟠): Locations/Resources pflegen, Buchungskalender, manuelle Buchung, Storno, Tagesübersicht.
**E19 Open Play** (🟠): Sessions anlegen, Kapazität, Online-Anmeldung, Warteliste, Personen-Ticket.
**E20 Event-Buchung** (🟠🔴): Angebot → Buchung, Anzahlung/Zahlung, Bestätigung.
**E21 Liga** (🟠): Liga beitreten, Spieltage, Resultate eintragen, Rankings/Tabelle.
**E22 Turniere** (🟠): Anmeldung/Warteliste, Startgeld, Seeding/Brackets, Resultate.
**E23 QR-Token** (🟠🔴): signierte zeitgebundene Pässe, offline-Verifikation, Anti-Replay, Revocation.
**E24 Door-Hardware Glattbrugg** (🟠🔴): Scanner/Türsteuerung anbinden, Zutritts-Logs, Fallback.
**E25 Admin Vollausbau** (🟠): Finanzen/Reports, Liga-/Turnier-Mgmt, Pricing-Rules, RBAC location-scoped, Audit, GDPR-Export/Löschung.
**E26 Security/Compliance** (🔴): Pen-/Review vor Live, Consent-/Lösch-Workflows, Backup-Restore-Test.
**E27 Ops** (🟠): Monitoring (Sentry), Backups, CI/CD-Tests.

---

## 7. Technische Tasks

Konkrete technische To-dos, fokussiert auf das 6–8-Wochen-Fenster (🟢) plus die ersten Kern-Tasks (🟠). Spätere Phasen sind als Task-Cluster skizziert.

### Phase 1 + 4a — Selbst baubar (🟢)

**Foundation (E1)**
- [ ] Next.js + TypeScript + Tailwind Projekt aufsetzen
- [ ] Git-Repo + Branch-Strategie (main + preview)
- [ ] Hosting (Vercel o. EU-Region) verbinden, Auto-Deploy
- [ ] Domain + SSL + Redirects
- [ ] Basis-Ordnerstruktur (pages, components, content/data, styles)
- [ ] `.env`-Handling für Keys (Mail-Service, Analytics)

**Design-System (E2)**
- [ ] Design-Tokens (Farben, Typo, Spacing, Radius) als Theme
- [ ] Komponenten: Button, Card, Input, Select, Nav/Header, Footer, Section, Hero
- [ ] Responsive Layout-Grid; Mobile-Menü; Sticky-CTA
- [ ] Komponentengalerie/Styleguide-Seite (intern)

**Seiten & Content (E3, E4, E5)**
- [ ] Routing-Struktur gemäss Sitemap (Public-Teil)
- [ ] Seiten: Home, /buchen (Hub), /liga, /turniere, /buchen/open-play, /events, /about, /kontakt
- [ ] Locations: Übersicht + dynamische Detailseite `/locations/[slug]`; Standortdaten als Daten-Datei (inkl. Glattbrugg)
- [ ] Karten-Einbindung (z. B. statische Karte/Map-Embed)
- [ ] SEO: Meta/OG-Tags, sitemap.xml, robots.txt
- [ ] Analytics (datenschutzkonform) + Event-Tracking (Anfrage gesendet)
- [ ] Bild-Optimierung, Lazy-Load, Lighthouse-Check

**Lead-Funnel (E6, E9)**
- [ ] Mail-Service-Anbindung (z. B. Resend/Formspree) — Server-Route oder Service
- [ ] Formulare: Kontakt, Tisch/Training-Anfrage, Event-Anfrage, Newsletter
- [ ] Validierung + Spam-Schutz (Honeypot/Captcha)
- [ ] Bestätigungs-Mails an Besucher + Benachrichtigung an Lounge

**Event-Preisrechner (E8)**
- [ ] Pricing-Regeln als Konfig-Objekt (Packages, Pax-Preise, Add-ons, Zuschläge, Rabatte)
- [ ] Interaktive Eingabe-UI (Package, Pax, Datum, Dauer, Add-ons)
- [ ] Live-Berechnung + transparente Preisaufschlüsselung
- [ ] Übergabe Estimate → Anfrageformular

**Legal & Consent (E7)** — 🔴-Review bei Texten
- [ ] Seiten Impressum/AGB/Datenschutz (Inhalt)
- [ ] Cookie-/Consent-Banner; Analytics-Gating an Consent
- [ ] Datenschutztext fachlich prüfen lassen

### Phase 2 — Buchungs-Fundament (🟠, Dev)

**Entscheidung & Spec (E10)** — 🟢 + Review
- [ ] Ocio-Status/Anforderungen mit Saurabh/AGON klären
- [ ] Booking-Spec schreiben (Arten, Slots, Preise, Storno, Datenfelder)
- [ ] Entscheidung dokumentieren (Custom vs. Ocio vs. SaaS)

**Backend-Foundation (E11)** — 🟠
- [ ] PostgreSQL (EU/CH) + ORM (Prisma/Drizzle) aufsetzen
- [ ] Schema: locations, resources, bookings, users (+ Migrations)
- [ ] API-Layer mit Auth, Validierung (Zod), Fehler-Contracts
- [ ] Redis (Holds/Cache) provisionieren
- [ ] CI/CD + Test-Setup (E27-Start)

**Kritische Kern-Tasks (E13/E14)** — 🟠🔴 *(nicht ohne Review live!)*
- [ ] Verfügbarkeits-Logik + Slot-Berechnung
- [ ] Redis-Hold + **Postgres Exclusion Constraint** (Doppelbuchungsschutz)
- [ ] Stripe/TWINT-Integration serverseitig + Webhook (idempotent)
- [ ] **Security-/Tech-Review vor Go-Live mit echtem Geld**

### Spätere Phasen — Task-Cluster (Auszug)

**E12 Auth:** Auth-Provider integrieren · Sessions/JWT · Gast-Checkout · MFA Admin.
**E15/E17 Buchungs-Flow:** Flow-UI · Hold→Pay→Confirm · Confirmation-Mail · Storno-Logik.
**E18 Admin-Basis:** Admin-Auth · Locations/Resources-CRUD · Buchungskalender · manuelle Buchung.
**E19 Open Play:** Session-Model · Capacity-Counter (atomar) · Anmelde-Flow · Warteliste.
**E21/E22 Liga/Turniere:** Memberships/Anmeldung · Spiel-/Match-Model · Resultat-Eingabe · Rankings/Brackets.
**E23/E24 QR Glattbrugg:** Token-Signierung · Verifikations-Endpoint/Offline · Hardware-Anbindung · Access-Logs · **Security-Review**.
**E25 Admin voll:** Finance/Reports · Pricing-Rules-UI · RBAC location-scoped · Audit-Log · GDPR-Tools.
**E26 Security:** Dependency-Scan · Pen-/Code-Review · Backup-Restore-Test · Consent-/Lösch-Workflows.

---

## 8. Abhängigkeiten

### 8.1 Abhängigkeits-Graph (vereinfacht)

```
E1 (Foundation)
 └─ E2 (Design-System)
     ├─ E3 (Public-Seiten) ── E5 (SEO/Analytics) , E7 (Legal)
     ├─ E4 (Locations)
     ├─ E6 (Lead-Funnel) ──┐
     └─ E8 (Preisrechner) ─┴─ E9 (Event-Anfrage)

E10 (Build-vs-Buy-Entscheidung)   ← unabhängig, kann parallel ab Tag 1
 ├─ [Custom-Pfad] E11 (Backend) ─ E12 (Auth)
 │                   └─ E13 (Booking-Core) ─ E14 (Payments) ─ E15 (Tisch-Buchung) ─ E17 (Bestätigung)
 │                   └─ E18 (Admin-Basis)
 │   E13+E14 ─ E19 (Open Play)
 │   E14+E8  ─ E20 (Event-Buchung)
 │   E11+E12 ─ E21 (Liga) , E22 (Turniere)
 │   E13     ─ E23 (QR) ─ E24 (Hardware Glattbrugg)
 │   E18+E21+E22+E14 ─ E25 (Admin voll)
 └─ [Ocio-Pfad]   E16 (Ocio-Integration)  ← ersetzt E13–E15 weitgehend

Übergreifend: E27 (Ops) ab E11 ; E26 (Security-Review) VOR jedem Live mit Geld/Daten
```

### 8.2 Kritische Abhängigkeiten (Engpässe)

| Abhängigkeit | Wirkung | Konsequenz |
|---|---|---|
| **E10 Build-vs-Buy** blockiert gesamten Buchungs-Track | Solange offen, kein Online-Payment-Bau | Frühest möglich klären (Ocio-Status) |
| **E13 Booking-Core** ist Voraussetzung für Open Play, QR, (Event-Buchung) | Zentraler Engpass | Sorgfältig + mit Review bauen |
| **E14 Payments** vor jeder echten Online-Buchung | Geld-/PCI-kritisch | 🔴 Review zwingend |
| **E11 Backend** vor Accounts, Liga, Turniere, Admin | Fundament | Erst nach Entscheidung E10 |
| **E24 Hardware Glattbrugg** hängt an Vor-Ort-Technik | Externe Abhängigkeit | Hardware früh evaluieren (offene Frage §9) |
| **Phase 1 hat KEINE Abhängigkeit** zum Buchungs-Track | Entkoppelt | → sofort selbst baubar, blockiert durch nichts |

---

## 9. Offene Fragen (vor/während Umsetzung zu klären)

Gruppiert nach Dringlichkeit. ⚠️ = blockiert einen Track, wenn ungeklärt.

### A — Buchungs-Strategie (blockierend für Phase 2)
1. ⚠️ **Ocio:** Ist Ocio öffentlich verfügbar? Gibt es eine API/Embed? Konditionen/Kosten? Deckt es Tisch-Slots, Multi-Table, QR ab? *(→ Saurabh/AGON kontaktieren — Voraussetzung für E10)*
2. ⚠️ **Build vs. Buy final:** Custom-Core, Ocio oder anderes Booking-SaaS? Und: Budget für eine:n externe:n Entwickler:in vorhanden?
3. **Wer baut den Dev-Teil (Lane C/D)?** Saurabh nur für Ocio — wer übernimmt Custom-Backend, falls dieser Weg gewählt wird?

### B — Zahlungen & Recht
4. **Payment-Provider:** Stripe (mit TWINT) oder CH-nativ (Datatrans/Payrexx)? Firmen-/Bankdaten für Konto vorhanden?
5. **Preismodell** für Tisch-Buchung, Open Play, Training (Preise, Tageszeiten/Peak, Rabatte)? *(Auch für den Preisrechner nötig.)*
6. **Event-Pakete & Preise** final (Basispreis, Pro-Person, Add-ons) für den Preisrechner?
7. **Legal:** Wer prüft Datenschutzerklärung/AGB fachlich (revDSG/GDPR)? *(🔴-Punkt)*

### C — Standorte & Hardware
8. ⚠️ **Glattbrugg QR-Hardware:** Welches Türsystem/Scanner ist vorhanden oder geplant? Marke/API? Gibt es schon Hardware? *(Blockiert Phase 6)*
9. **Launch-Standorte:** Welche Standorte gehen zum Start live? Wie viele Tische je Standort? Öffnungszeiten?

### D — Setup & Inhalte
10. **Content:** Wer liefert Texte, Fotos, Standortdaten, Öffnungszeiten? Wann verfügbar?
11. **Branding:** Existieren Logo, Farben, Brand-Guidelines? Oder im Zuge von E2 zu definieren?
12. **Domain:** Wo liegt die Domain (pingponglounge.ch)? Zugang vorhanden?
13. **CMS:** Willst du Inhalte selbst pflegen (→ leichtes CMS/Daten-Dateien) oder reicht Code-Pflege?
14. **Hosting-Region:** EU oder CH (Datenresidenz)? Präferenz/Constraints?
15. **Newsletter/CRM-Tool:** Präferenz (z. B. Mailchimp, Brevo)?

---

## 10. Sprintplanung — 6–8 Wochen (Phase 1 + Start Phase 2)

**Annahmen (klar markiert):**
- Setup: **Founder + Claude (AI-assisted)**, Lane A.
- Velocity-Annahme: **~8–9 Founder-Tage / 2-Wochen-Sprint** (≈ 4 produktive Tage/Woche) → **~22–26 SP/Sprint**.
- **4 Sprints × 2 Wochen = 8 Wochen**. Kompression auf **6 Wochen** möglich, indem Sprint 4 (Polish) gekürzt wird.
- Der **transaktionale Buchungskern (E11+) wird NICHT in diesem Fenster vom Founder gebaut** — er beginnt erst nach der Entscheidung (E10), durch Dev/Saurabh/Ocio. Das Fenster liefert: **fertige Stufe-1-Website + getroffene Buchungs-Entscheidung + Spec**.

### Sprint 1 (Woche 1–2) — Fundament & Design

**Ziel:** Deploybare Seite mit Design-System und Startseiten-Gerüst live.

| Story | Lane | SP |
|---|---|---|
| US-E1-1/2/3 Projekt-Setup, Auto-Deploy, Domain | 🟢 | 8 |
| US-E2-1/2/3 Design-System, Navigation, Brand-Look | 🟢 | 13 |
| US-E3-1 Startseite (Hero/Discovery) | 🟢 | 5 |

**≈ 26 SP.** *Definition of Done:* Seite live unter Domain, Design-System steht, Startseite sichtbar.

### Sprint 2 (Woche 3–4) — Public-Seiten & Locations

**Ziel:** Alle Info-Seiten + Locations (inkl. Glattbrugg) live.

| Story | Lane | SP |
|---|---|---|
| US-E3-2/3/4/5 Liga/Turniere/Open-Play-Info, About/Kontakt, Buchen-Hub | 🟢 | 14 |
| US-E4-1/2/3 Locations-Übersicht + Detail (Glattbrugg) + pflegbare Daten | 🟢 | 8 |

**≈ 22 SP.** *DoD:* Komplette Public-Navigation funktioniert; alle Standorte inkl. Glattbrugg gepflegt.

### Sprint 3 (Woche 5–6) — Preisrechner & Lead-Funnel (Umsatz-Pipeline)

**Ziel:** Event-Preisrechner + alle Anfrage-/Lead-Funnels live → B2B- und Buchungs-Nachfrage wird erfasst.

| Story | Lane | SP |
|---|---|---|
| US-E8-1/2/3 Event-Pakete + Live-Preisrechner + konfigurierbare Regeln | 🟢 | 13 |
| US-E9-1/2 Event-Anfrage aus Estimate + strukturierte Lead-Mail | 🟢 | 5 |
| US-E6-1/2/3 Tisch/Training-Anfrage, zuverlässiger Mailversand, Newsletter | 🟢 | 8 |

**≈ 26 SP.** *DoD:* Firmen können Events anfragen (mit Preis), Gäste können Tische/Training anfragen — alles per E-Mail beim Founder.

### Sprint 4 (Woche 7–8) — SEO/Legal/Launch + Buchungs-Entscheidung

**Ziel:** Launch-Reife der Stufe-1-Website + getroffene Build-vs-Buy-Entscheidung + Booking-Spec.

| Story | Lane | SP |
|---|---|---|
| US-E5-1/2/3 SEO, Analytics, Performance | 🟢 | 8 |
| US-E7-1/2 Legal-Seiten + Cookie-Consent | 🟢🔴 | 5 |
| US-E10-1/2 Ocio-Status klären + Booking-Spec schreiben | 🟢+Review | 5 |
| QA, Polish, **Launch** | 🟢 | — |

**≈ 18 SP + Launch.** *DoD:* **Stufe-1-Website LIVE** (SEO/legal-ready); Buchungs-Entscheidung dokumentiert; Spec bereit zur Übergabe an Dev/Saurabh/Ocio.

### Nach dem Fenster (ab Woche 9) — Übergang Phase 2 (Dev/Ocio)

Je nach Entscheidung aus E10 startet: **Custom-Pfad** (E11→E14→E15, mit Dev + 🔴-Review) **oder Ocio-Pfad** (E16 mit Saurabh). Parallel: E18 Admin-Basis. Dieser Teil ist **nicht** founder-allein, daher außerhalb des 6–8-Wochen-Fensters.

### Sprint-Überblick

```
Sprint 1 (Wo 1–2)  Fundament & Design          ~26 SP  🟢
Sprint 2 (Wo 3–4)  Public-Seiten & Locations   ~22 SP  🟢
Sprint 3 (Wo 5–6)  Preisrechner & Lead-Funnel  ~26 SP  🟢
Sprint 4 (Wo 7–8)  SEO/Legal/Launch + E10      ~18 SP  🟢(+Review)
────────────────────────────────────────────────────────
                   LAUNCH Stufe-1-Website + Buchungs-Entscheidung
ab Wo 9            Phase 2 Buchungskern         (Dev/Ocio, 🟠🔴/🔵)
```

---

## 11. Aufwand pro Modul (Story Points + Personentage)

**PT-Konvention:** 🟢 = Founder-Tage (mit Claude); 🟠/🔵/🔴 = Entwickler-Tage. Werte gerundet, inkl. Unsicherheit.

| Modul / Phase | Lane | SP | PT | Wer |
|---|---|---|---|---|
| **Phase 1 — Website + Basisstruktur** (E1–E7) | 🟢 | ~71 | **~27 Founder-Tage** | Du + Claude |
| **Phase 4a — Event-Preisrechner** (E8–E9) | 🟢 | ~18 | **~7 Founder-Tage** | Du + Claude |
| **Phase 2 — Entscheidung & Spec** (E10) | 🟢+Review | ~5 | ~2 Founder-Tage | Du (+ Saurabh-Input) |
| *Zwischensumme selbst baubar (6–8-Wochen-Fenster)* | 🟢 | **~94** | **~36 Founder-Tage** | **Du + Claude** |
| **Phase 2 — Buchungskern Custom** (E11–E15, E17) | 🟠🔴 | ~110 | **~47 Dev-Tage** | Externer Dev + 🔴-Review |
| *— ALT: Ocio-Pfad statt Custom-Kern* (E16) | 🔵 | ~21 | *Saurabh/Ocio* | Saurabh / Ocio |
| **Phase 7a — Admin-Basis** (E18) | 🟠 | ~21 | ~9 Dev-Tage | Externer Dev |
| **Phase 3 — Open Play** (E19) | 🟠 | ~21 | ~8 Dev-Tage | Externer Dev |
| **Phase 4b — Event-Buchung** (E20) | 🟠🔴 | ~13 | ~6 Dev-Tage | Externer Dev + Review |
| **Phase 5 — Liga / Turniere** (E21–E22) | 🟠 | ~55 | ~23 Dev-Tage | Externer Dev |
| **Phase 6 — QR-Zutritt Glattbrugg** (E23–E24) | 🟠🔴 | ~34 | ~16 Dev-Tage | Dev + Review + Hardware |
| **Phase 7b — Admin Vollausbau** (E25) | 🟠 | ~34 | ~14 Dev-Tage | Externer Dev |
| **Übergreifend — Security & Ops** (E26–E27) | 🔴🟠 | ~21 | ~11 Dev-Tage | Dev + Security-Review |

### Aggregierte Sicht

| Kategorie | SP | PT |
|---|---|---|
| 🟢 **Selbst baubar (Founder + Claude)** | ~94 | **~36 Founder-Tage** |
| 🟠🔴 **Braucht Dev / Review (Custom-Pfad gesamt)** | ~309 | **~130 Dev-Tage** |
| 🔵 **Ocio-Pfad** (ersetzt grossen Teil des Custom-Kerns) | ~21 | *Saurabh/Ocio* |

> **Lesart:** Rund **36 Founder-Tage** bringen dich mit Claude bis zur **live Stufe-1-Plattform inkl. Event-Preisrechner und Lead-Funnel**. Der transaktionale Rest (~130 Dev-Tage Custom, oder deutlich weniger über Ocio) ist der dev-/review-pflichtige Teil — bewusst nach der Build-vs-Buy-Entscheidung. Die Ocio-Option kann den teuersten Block (Booking-Core E13–E15, ~60 SP) weitgehend ersetzen.

---

## 12. Zusammenfassung für die Besprechung

**Drei Kernaussagen für das Gespräch mit dem Team / Saurabh:**

1. **Phase 1 ist entkoppelt und selbst baubar.** Eine moderne, launch-fähige Plattform-Website inkl. Event-Preisrechner und Anfrage-Funnel entsteht in **~6–8 Wochen mit Claude** (~36 Founder-Tage), ohne auf Dev oder Ocio zu warten. Das hebt sofort Sichtbarkeit und B2B-Leads.
2. **Der Buchungskern ist die bewusste Weiche.** Online-Buchung + Bezahlung + QR sind Lane C/D — sie brauchen eine:n Entwickler:in und ein Security-Review. Hier ist **Ocio (via Saurabh) eine ernsthafte „Buy"-Option**, die den teuersten Eigenbau-Block ersetzen könnte — sobald geklärt ist, ob Ocio verfügbar und passend ist.
3. **Reihenfolge = Risiko-Disziplin.** Erst Lane A liefern (Wert ohne Risiko), parallel die Buchungs-Entscheidung treffen, dann den Kern sauber bauen/integrieren. Nichts Geld-/Daten-kritisches geht ohne Review live.

**Sofort-To-dos:** (1) Ocio-Status mit Saurabh/AGON klären · (2) Preis-/Paketdaten + Standortdaten zusammenstellen · (3) Glattbrugg-Hardware prüfen · (4) Sprint 1 starten (Foundation + Design).

---

*Umsetzungsplanung auf Basis des Architektur-Blueprints v1.0. Noch kein Code — Planung zur Abstimmung. Aufwände sind Schätzungen und werden pro Sprint verfeinert.*

