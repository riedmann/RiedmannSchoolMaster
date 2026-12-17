# Sprint – React Routing: Aufgaben

> **Grundlage:** `Routing_2_Lernunterlagen.md`
> **Kompetenzen:** siehe `Routing_1_Themenuebersicht.md`
> **Konvention:** Antworten auf Deutsch, alle **Bezeichner** auf **Englisch**, Code **explizit typisiert**

**Alle Konstrukte (`BrowserRouter`, `Routes`, `Route`, `index`, `path="*"`, Layout-Route, `<Outlet />`, `Link`, `NavLink`, `end`) müssen in Deinem Code vorkommen.**

---

## Aufgabe 1 – Theorie

Beantworte die Fragen schriftlich in Deiner `README.md`.

1. Was ist eine **Single Page Application**? Was passiert bei einem Seitenwechsel im Unterschied zu einer klassischen Website?
2. Wozu braucht man `BrowserRouter`? Wo wird er eingebunden?
3. Was bedeuten `index` und `path="*"` bei einer Route?
4. Was ist eine **Layout-Route**, und welche Aufgabe hat `<Outlet />`?
5. Warum soll man für interne Links **kein `<a href>`** verwenden?
6. Was ist der Unterschied zwischen `Link` und `NavLink`?
7. Wann ist ein `NavLink` aktiv? Was ändert die Prop `end`?
8. Welche zwei Dinge fügt React Router zu einem aktiven `NavLink` automatisch hinzu?

---

## Aufgabe 2 – Code lesen

Gegeben ist folgende Konfiguration:

```tsx
<Routes>
  <Route element={<MainLayout />}>
    <Route index element={<StartPage />} />
    <Route path="courses" element={<CoursesLayout />}>
      <Route index element={<CourseListPage />} />
      <Route path="react" element={<ReactCoursePage />} />
      <Route path="uml" element={<UmlCoursePage />} />
    </Route>
    <Route path="contact" element={<ContactPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>
```

Die Navigation in `MainLayout` und `CoursesLayout`:

```tsx
// MainLayout
<NavLink to="/">Start</NavLink>
<NavLink to="/courses">Courses</NavLink>
<NavLink to="/contact">Contact</NavLink>

// CoursesLayout
<NavLink to="/courses">All courses</NavLink>
<NavLink to="/courses/react">React</NavLink>
<NavLink to="/courses/uml">UML</NavLink>
```

Fülle die Tabelle aus:

| URL | Welche Komponenten werden angezeigt (von außen nach innen)? | Aktive NavLinks |
|-----|-------------------------------------------------------------|-----------------|
| `/` | | |
| `/courses` | | |
| `/courses/uml` | | |
| `/contact` | | |
| `/courses/java` | | |

**Zusatzfragen:**
1. Welcher Link der `CoursesLayout`-Navigation ist bei `/courses/uml` **ungewollt** ebenfalls aktiv? Wie behebst Du das?
2. Wie viele `<Outlet />` braucht `MainLayout`, wie viele `CoursesLayout`?

---

## Aufgabe 3 – Fehler finden

Der folgende Code enthält **mindestens 7 Fehler**. Manche führen zu Compiler- oder Laufzeitfehlern, andere zu falschem Verhalten.

```tsx
// main.tsx
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// App.tsx
function App(): JSX.Element {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={HomePage} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="account" element={<AccountLayout />}>
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

// Layout.tsx
function Layout(): JSX.Element {
  return (
    <>
      <header>
        <nav>
          <a href="/">Home</a>
          <NavLink to="/products" className="active">Products</NavLink>
          <NavLink to="/account">Account</NavLink>
        </nav>
      </header>
      <main></main>
      <footer>© MiniShop</footer>
    </>
  );
}
```

1. Finde und beschreibe **alle Fehler** (Tabelle: Fehler → Folge → Korrektur).
2. Schreibe den **korrigierten Code**.

<details>
<summary><strong>Hinweis</strong> (erst aufklappen, wenn Du nicht weiterkommst)</summary>

Achte auf: `main.tsx` · `element` · Pfade verschachtelter Routen · fehlende Routen · Links im Header · `className` · der Inhalt von `<main>`.
</details>

---

## Aufgabe 4 – Routing in Deine App einbauen

Erweitere **Deine eigene React-App** aus Sprint 1 um Routing.

**Anforderungen:**
- `react-router` installiert, App in `main.tsx` mit `BrowserRouter` umschlossen
- Mindestens **4 Seiten** im Ordner `pages/`, darunter:
  - eine **Startseite** als `index`-Route
  - die Seite mit Deinem **API-Aufruf aus Sprint 1**
  - eine **„About“**-Seite
  - eine **404-Seite** (`path="*"`) mit `Link` zurück zur Startseite
- Ein **Layout** (`components/Layout.tsx`) mit Header, Navigation, `<Outlet />` und Footer
- Eine **Navigation** (`components/NavBar.tsx`) mit `NavLink`s, die Navigationspunkte als Array `NavItem[]` mit `map()` erzeugt
- Der aktive Link ist per CSS **deutlich sichtbar** hervorgehoben, über eine **`className`-Funktion** mit `NavLinkRenderProps`
- **Kein** `<a href>` für interne Links
- `npm run build` läuft ohne Fehler

**Test:** Gib jede URL direkt in die Adressleiste ein, rufe eine falsche URL auf und navigiere mit dem „Zurück“-Button des Browsers. Prüfe jeweils, ob die richtige Seite angezeigt und der richtige Link hervorgehoben wird.

---

## Aufgabe 5 – Verschachteltes Layout

Ergänze in Deiner App einen Bereich mit **eigenem Layout**, z. B. `/account`, `/settings` oder `/help`.

**Anforderungen:**
- Eine Layout-Komponente für den Bereich (z. B. `AccountLayout.tsx`) mit Überschrift, **Unter-Navigation** aus `NavLink`s und eigenem `<Outlet />`
- Mindestens **3 Unterseiten**, eine davon als `index`-Route
- **Relative** Pfade in den Kind-Routen
- Der Übersichts-Link der Unter-Navigation nutzt **`end`**, damit er auf den Unterseiten nicht aktiv ist
- Der Link zum Bereich in der **Haupt-Navigation** bleibt auf allen Unterseiten aktiv
- Zeichne den **Routenbaum** Deiner App (wie in den Lernunterlagen, Kap. 4) und füge ihn in die README ein

---

## Mindestanforderungen (Abnahme)

- [ ] Theoriefragen aus **Aufgabe 1** beantwortet
- [ ] **Aufgabe 2:** Tabelle und Zusatzfragen beantwortet
- [ ] **Aufgabe 3:** Fehlertabelle und korrigierter Code
- [ ] **Aufgabe 4:** Routing in der eigenen App
- [ ] **Aufgabe 5:** verschachteltes Layout und Routenbaum
- [ ] In Deinem Code kommen **alle** folgenden Konstrukte vor:
  - [ ] `BrowserRouter`
  - [ ] `Routes` und `Route` mit `path` und `element`
  - [ ] `index`-Route
  - [ ] `path="*"`
  - [ ] Layout-Route (ohne `path`) mit `<Outlet />`
  - [ ] verschachteltes Layout mit eigenem `<Outlet />`
  - [ ] `Link`
  - [ ] `NavLink` mit `className`-Funktion
  - [ ] `NavLink` mit `end`
- [ ] Alle Bezeichner auf **Englisch**, Code explizit typisiert, kein `any`
- [ ] Keine Fehler aus der Fehlertabelle der Lernunterlagen (Kap. 8)

---

## Bonus (für Schnelle)

- **Barrierefreiheit:** Style den aktiven Link zusätzlich über das Attribut `[aria-current="page"]` statt nur über die Klasse.
- **Mobile Navigation:** Ein Burger-Menü, das sich nach dem Klick auf einen `NavLink` automatisch schließt (`useState` im Layout).
- **Seitentitel:** Jede Seite setzt mit `useEffect` den `document.title` (z. B. „Products · MiniShop“).
- **Breadcrumb:** Im `AccountLayout` eine Pfadanzeige wie „Home › Account › Orders“ aus `Link`s.
- **Ausblick:** Lies in der React-Router-Doku nach, wie `useParams` funktioniert, und überlege, wie eine Detailseite `/products/:id` in Deinen Routenbaum passen würde.

---

## Abgabe

1. Code im Git-Repository
2. `README.md` mit:
   - Antworten zu den Aufgaben 1, 2 und 3
   - Liste aller Routen (URL → Seite)
   - Routenbaum aus Aufgabe 5
   - Tabelle: **Konstrukt → Datei**, in der es verwendet wird
3. Live-Demo (ca. 5 Min.): durch alle Seiten navigieren, 404-Seite zeigen, den verschachtelten Bereich und die aktiven Links erklären

---

## Bewertung

| Kriterium | Gewichtung |
|-----------|-----------|
| Alle Konstrukte vorhanden und **sinnvoll** eingesetzt | 30 % |
| Funktionalität: richtige Seite pro URL, kein Neuladen, 404 greift, aktive Links stimmen | 25 % |
| Layout-Struktur: gemeinsames Layout, verschachteltes Layout, nichts doppelt | 15 % |
| Theorie, Code lesen und Fehleranalyse (Aufgaben 1–3) | 15 % |
| Code-Qualität: Ordnerstruktur `pages/`/`components/`, Benennung, Typisierung | 10 % |
| Präsentation | 5 % |
