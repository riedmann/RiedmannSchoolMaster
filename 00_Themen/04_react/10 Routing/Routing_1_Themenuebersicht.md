# Sprint – React Routing: Themenübersicht und Kompetenzen

> **Sprint:** React Routing mit **Routes**, **NavLink** und **Layout**
> **Unterlagen:** `Routing_2_Lernunterlagen.md` (Input und Theorie) · `Routing_3_Aufgaben.md` (Aufgaben, Abnahme, Bewertung)
> **Voraussetzung:** Sprint 1 (Komponenten, `useState`, `useEffect`, API-Aufruf), eigene React-App mit TypeScript
> **Version:** React Router 8 (Paket `react-router`), React 19
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** (Komponenten, Variablen, Funktionen) auf **Englisch**, Code **explizit typisiert**

---

## Themen

### Grundlagen

* Was ist Routing? Single Page Application (SPA)
* React Router installieren und einbinden (`BrowserRouter`)

### Routes

* `Routes` und `Route` mit `path` und `element`
* Startseite mit `index`
* 404-Seite mit `path="*"`
* Verschachtelte Routen

### Layout

* Layout-Route (Route ohne `path`)
* `<Outlet />` als Platzhalter für die aktuelle Seite
* Verschachtelte Layouts (z. B. Kontobereich mit Unter-Navigation)

### NavLink

* `<a>` vs. `Link` vs. `NavLink`
* Aktiven Link hervorheben: Klasse `active`, `className`-Funktion mit `isActive`
* `end`-Prop

### Ergänzend

* Ordnerstruktur `pages/` und `components/`
* Ausblick: `useParams`, `useNavigate` (nächster Sprint)

**Alle Konstrukte müssen in Deinem Code vorkommen.**

---

## Kompetenzen

Am Ende des Sprints kannst Du …

### Wissen

- [ ] … erklären, was eine **Single Page Application** ist und was **clientseitiges Routing** bedeutet.
- [ ] … die Aufgaben von `BrowserRouter`, `Routes`, `Route`, `Outlet`, `Link` und `NavLink` nennen.
- [ ] … erklären, wofür `index` und `path="*"` verwendet werden.

### Verstehen

- [ ] … erklären, warum man für interne Links **kein `<a href>`** verwendet.
- [ ] … erklären, wie eine **Layout-Route** mit `<Outlet />` funktioniert und warum Header und Footer beim Seitenwechsel stehen bleiben.
- [ ] … den Unterschied zwischen `Link` und `NavLink` erklären.
- [ ] … erklären, wann ein `NavLink` aktiv ist und was die `end`-Prop daran ändert.
- [ ] … aus einer `Routes`-Konfiguration ablesen, **welche Komponenten** bei einer bestimmten URL angezeigt werden.

### Anwenden

- [ ] … React Router in ein Vite-Projekt einbinden.
- [ ] … Seiten als **eigene Komponenten** im Ordner `pages/` anlegen und als Routen registrieren.
- [ ] … ein **gemeinsames Layout** mit Header, Navigation, `<Outlet />` und Footer bauen.
- [ ] … eine **Navigation mit `NavLink`** bauen, bei der die aktive Seite per CSS hervorgehoben ist.
- [ ] … eine **404-Seite** einrichten.
- [ ] … einen Bereich mit **verschachteltem Layout** und eigener Unter-Navigation bauen.

### Bewerten

- [ ] … **Fehler** in einer Routing-Konfiguration erkennen und korrigieren (fehlender `BrowserRouter`, fehlendes `<Outlet />`, `<a href>`, falsche Pfade …).
- [ ] … entscheiden, welche Teile einer App ins **Layout** gehören und welche in die **Seiten**.

---

## Ablauf des Sprints

| Phase | Inhalt | Unterlage |
|-------|--------|-----------|
| 1 | Was ist Routing? Installation, `BrowserRouter` | Lernunterlagen, Kap. 1–2 |
| 2 | `Routes`, `Route`, `index`, `*` | Lernunterlagen, Kap. 3 |
| 3 | Layout-Route und `<Outlet />`, verschachtelte Layouts | Lernunterlagen, Kap. 4 |
| 4 | `Link` und `NavLink`, aktive Links | Lernunterlagen, Kap. 5 |
| 5 | Ordnerstruktur, Gesamtbeispiel, Fehler | Lernunterlagen, Kap. 6–8 |
| 6 | Theorie und Code lesen | Aufgaben 1 und 2 |
| 7 | Fehler finden | Aufgabe 3 |
| 8 | Routing in die eigene App einbauen | Aufgabe 4 |
| 9 | Verschachteltes Layout | Aufgabe 5 |
| 10 | Abgabe und Präsentation | Aufgaben, Abgabe |

---

## Voraussetzungen

- Node.js **22.22 oder neuer**, React **19.2.7 oder neuer** (Mindestversionen von React Router 8)
- Eigene React-App mit TypeScript aus Sprint 1
