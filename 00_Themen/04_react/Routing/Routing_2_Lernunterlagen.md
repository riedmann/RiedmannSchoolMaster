# Sprint – React Routing: Lernunterlagen

> **Inhalt:** Input und Theorie zu `Routes`, `NavLink` und Layout mit React Router
> **Siehe auch:** `Routing_1_Themenuebersicht.md` (Kompetenzen) · `Routing_3_Aufgaben.md` (Aufgaben)
> **Bilder:** im Ordner `routing_bilder/` neben dieser Datei
> **Version:** React Router 8 (Paket `react-router`), React 19, TypeScript
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** auf **Englisch**, Code **explizit typisiert**

---

## Inhaltsverzeichnis

1. [Was ist Routing?](#1-was-ist-routing)
2. [Installation und BrowserRouter](#2-installation-und-browserrouter)
3. [Routes und Route](#3-routes-und-route)
4. [Layout und Outlet](#4-layout-und-outlet)
5. [Link und NavLink](#5-link-und-navlink)
6. [Ordnerstruktur](#6-ordnerstruktur)
7. [Gesamtbeispiel](#7-gesamtbeispiel)
8. [Häufige Fehler](#8-häufige-fehler)
9. [So baust Du Routing in Deine App ein](#9-so-baust-du-routing-in-deine-app-ein)
10. [Zusammenfassung und Ausblick](#10-zusammenfassung-und-ausblick)

---

## 1. Was ist Routing?

### Klassische Website vs. Single Page Application

| | Klassische Website | **Single Page Application (SPA)** |
|---|---|---|
| HTML-Seiten | eine Datei pro Seite (`index.html`, `about.html` …) | **genau eine** `index.html` |
| Klick auf einen Link | Browser lädt eine **neue Seite** vom Server | JavaScript tauscht nur den **Inhalt** aus |
| Neuladen | bei jedem Seitenwechsel | **nie** (nur beim ersten Aufruf) |
| State (z. B. Warenkorb) | geht verloren | **bleibt erhalten** |

Eine React-App mit Vite ist eine SPA. Trotzdem soll es verschiedene **URLs** geben (`/`, `/products`, `/about`), damit man Seiten als Lesezeichen speichern, teilen und mit „Zurück“ navigieren kann.

### Was macht ein Router?

Ein **Router** verbindet **URL** und **Komponente**:

```
URL im Browser         →   React Router   →   angezeigte Komponente
/                      →                  →   <HomePage />
/products              →                  →   <ProductsPage />
/about                 →                  →   <AboutPage />
/irgendwas             →                  →   <NotFoundPage />
```

Wechselt die URL, zeigt React Router die passende Komponente an, **ohne** die Seite neu zu laden.

> **Merke:** Routing in einer SPA heißt: **Die URL bestimmt, welche Komponente angezeigt wird.**

---

## 2. Installation und BrowserRouter

```bash
npm install react-router
```

- Es gibt nur noch **ein** Paket: `react-router`. Das früher übliche `react-router-dom` wird für neue Projekte nicht mehr gebraucht.
- Die TypeScript-Typen sind bereits enthalten.
- React Router 8 benötigt **React 19.2.7+** und **Node.js 22.22+**.

### BrowserRouter

`BrowserRouter` umschließt die **gesamte App**. Er beobachtet die URL im Browser und stellt das Routing für alle Komponenten darin bereit.

```tsx
// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import './index.css';

const rootElement: HTMLElement | null = document.getElementById('root');
if (!rootElement) throw new Error('Element #root not found');

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

> Ohne `BrowserRouter` funktionieren `Routes`, `Link` und `NavLink` nicht. React meldet dann einen Fehler wie „useRoutes() may be used only in the context of a <Router> component“.

---

## 3. Routes und Route

### Grundform

```tsx
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/products" element={<ProductsPage />} />
  <Route path="/about" element={<AboutPage />} />
</Routes>
```

| Teil | Bedeutung |
|------|-----------|
| `<Routes>` | Container für alle Routen; wählt die **eine** Route, die am besten zur URL passt |
| `<Route>` | verbindet einen **Pfad** mit einer **Komponente** |
| `path` | der URL-Pfad, z. B. `"products"` oder `"/products"` |
| `element` | die anzuzeigende Komponente als **JSX**: `element={<ProductsPage />}` |

> ⚠ `element` erwartet **JSX**, nicht die Komponente selbst: `element={<HomePage />}` ✅, `element={HomePage}` ❌ (TypeScript-Fehler: *Type '() => Element' is not assignable to type 'ReactNode'*).

### index-Route: die Startseite

Eine Route mit `index` statt `path` wird angezeigt, wenn **genau** der Pfad der Eltern-Route aufgerufen wird.

```tsx
<Route index element={<HomePage />} />     {/* entspricht "/" */}
```

### 404-Seite mit `path="*"`

Der Stern passt auf **jede** URL, für die keine andere Route passt.

```tsx
<Route path="*" element={<NotFoundPage />} />
```

> Die **Reihenfolge** der Routen ist egal. React Router wählt automatisch die **genaueste** passende Route. `*` gewinnt nur, wenn nichts anderes passt.

### Verschachtelte Routen und Pfade

Routen können **ineinander** stehen. Die Pfade der Kinder werden dann an den Pfad der Eltern **angehängt**:

```tsx
<Route path="account" element={<AccountLayout />}>
  <Route index element={<ProfilePage />} />              {/* /account */}
  <Route path="orders" element={<OrdersPage />} />       {/* /account/orders */}
  <Route path="settings" element={<SettingsPage />} />   {/* /account/settings */}
</Route>
```

| Schreibweise im Kind | Ergebnis |
|----------------------|----------|
| `path="orders"` (relativ, **ohne** `/`) | ✅ `/account/orders` |
| `path="/account/orders"` (absolut, vollständig) | ✅ `/account/orders` |
| `path="/orders"` (absolut, passt nicht zum Eltern-Pfad) | ❌ Fehler: *Absolute route path "/orders" nested under path "/account" is not valid.* |

> **Empfehlung:** In verschachtelten Routen **relative Pfade ohne `/`** verwenden.

---

## 4. Layout und Outlet

### Das Problem

Header, Navigation und Footer sollen auf **jeder** Seite erscheinen. Sie in jede Seite zu kopieren, wäre doppelter Code, und bei jedem Seitenwechsel würden sie neu aufgebaut.

### Die Lösung: Layout-Route mit `<Outlet />`

1. Eine **Layout-Komponente** enthält alles, was immer gleich bleibt, und an der Stelle für den wechselnden Inhalt ein **`<Outlet />`**.
2. Eine **Route ohne `path`** mit `element={<Layout />}` umschließt alle Seiten-Routen.
3. React Router setzt die Seite der aktuellen URL **an der Stelle des `<Outlet />`** ein.

![Layout mit Outlet](routing_bilder/layout_outlet.png)

```tsx
// src/components/Layout.tsx
import type { JSX } from 'react';
import { Outlet } from 'react-router';
import NavBar from './NavBar';

function Layout(): JSX.Element {
  return (
    <div className="layout">
      <header className="header">
        <h1>MiniShop</h1>
        <NavBar />
      </header>

      <main className="content">
        <Outlet />          {/* hier erscheint die aktuelle Seite */}
      </main>

      <footer className="footer">© {new Date().getFullYear()} MiniShop</footer>
    </div>
  );
}

export default Layout;
```

```tsx
<Routes>
  <Route element={<Layout />}>                         {/* Layout-Route: kein path */}
    <Route index element={<HomePage />} />
    <Route path="products" element={<ProductsPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>
```

| Begriff | Bedeutung |
|---------|-----------|
| **Layout-Route** | Route **ohne `path`**, nur mit `element`. Sie ändert die URL nicht, umschließt aber alle Kind-Routen. |
| **`<Outlet />`** | Platzhalter im Layout. Hier erscheint das **Kind-Element**, das zur URL passt. |

> **Merke:** Ohne `<Outlet />` werden die Seiten **nicht angezeigt**, obwohl die Routen stimmen. Es erscheint nur das Layout.

### Verschachtelte Layouts

Ein Bereich der App kann ein **eigenes** Layout mit eigener Unter-Navigation haben, z. B. „My Account“. Dieses Layout steht **im** `<Outlet />` des Haupt-Layouts und hat selbst wieder ein `<Outlet />`.

![Routenbaum mit verschachteltem Layout](routing_bilder/routenbaum.png)

```tsx
// src/components/AccountLayout.tsx
import type { JSX } from 'react';
import { NavLink, Outlet } from 'react-router';

function AccountLayout(): JSX.Element {
  return (
    <section className="account">
      <h2>My Account</h2>
      <nav className="subnav">
        <NavLink to="/account" end>Profile</NavLink>
        <NavLink to="/account/orders">Orders</NavLink>
        <NavLink to="/account/settings">Settings</NavLink>
      </nav>
      <Outlet />            {/* hier erscheint die Unterseite des Kontobereichs */}
    </section>
  );
}

export default AccountLayout;
```

**Was bei `/account/orders` angezeigt wird:**

```
<Layout>                      Header, Navigation, Footer
  └─ <Outlet />  →  <AccountLayout>     Überschrift "My Account", Unter-Navigation
                       └─ <Outlet />  →  <OrdersPage />
```

---

## 5. Link und NavLink

### `<a>`, `Link` oder `NavLink`?

| Element | Verhalten | Verwenden für |
|---------|-----------|---------------|
| `<a href="/about">` | Browser lädt die **ganze Seite neu**, State geht verloren | ❌ **nicht** für interne Links; nur für **externe** Seiten |
| `<Link to="/about">` | Wechsel **ohne Neuladen** | normale Links im Inhalt („Zurück zur Startseite“) |
| `<NavLink to="/about">` | wie `Link`, weiß zusätzlich, ob er **aktiv** ist | **Navigation** (Menü, Tabs, Unter-Navigation) |

### Wann ist ein NavLink aktiv?

Ein `NavLink` ist **aktiv**, wenn die aktuelle URL mit seinem `to`-Pfad **beginnt**:

| NavLink | URL | aktiv? |
|---------|-----|:------:|
| `to="/account"` | `/account` | ✅ |
| `to="/account"` | `/account/orders` | ✅ |
| `to="/account" end` | `/account` | ✅ |
| `to="/account" end` | `/account/orders` | ❌ |
| `to="/"` | `/products` | ❌ (Sonderfall: `/` ist nur auf der Startseite aktiv) |

> **`end`-Prop:** Der Link ist **nur** aktiv, wenn die URL **genau** dem `to`-Pfad entspricht. Typischer Einsatz: der „Übersicht“-Link einer Unter-Navigation (`/account`), der sonst auch bei `/account/orders` aktiv wäre.

### Was passiert, wenn ein NavLink aktiv ist?

- Er bekommt automatisch die **CSS-Klasse `active`**.
- Er bekommt das Attribut **`aria-current="page"`** (wichtig für Screenreader).

**Variante 1 – Standard-Klasse `active` stylen:**

```css
.subnav a.active {
  font-weight: bold;
  text-decoration: underline;
}
```

**Variante 2 – eigene Klassen mit einer `className`-Funktion:**

`className` kann eine **Funktion** sein. Sie bekommt ein Objekt vom Typ `NavLinkRenderProps` mit `isActive` (und `isPending`) und gibt die Klassen als String zurück.

```tsx
// src/components/NavBar.tsx
import type { JSX } from 'react';
import { NavLink } from 'react-router';
import type { NavLinkRenderProps } from 'react-router';

interface NavItem {
  to: string;
  label: string;
}

const navItems: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/account', label: 'Account' },
];

function getLinkClass({ isActive }: NavLinkRenderProps): string {
  return isActive ? 'nav-link nav-link--active' : 'nav-link';
}

function NavBar(): JSX.Element {
  return (
    <nav className="nav">
      {navItems.map((item: NavItem): JSX.Element => (
        <NavLink key={item.to} to={item.to} className={getLinkClass}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default NavBar;
```

```css
.nav { display: flex; gap: 1rem; }
.nav-link { color: #333; text-decoration: none; padding: 0.25rem 0; }
.nav-link--active { font-weight: bold; border-bottom: 2px solid #2563eb; color: #2563eb; }

/* Standard-Klasse von NavLink ohne className-Funktion */
.subnav a.active { font-weight: bold; text-decoration: underline; }
```

**Variante 3 – `style`-Funktion** (für schnelle Tests, CSS-Klassen sind meist besser):

```tsx
<NavLink
  to="/about"
  style={({ isActive }: NavLinkRenderProps): CSSProperties => ({
    fontWeight: isActive ? 'bold' : 'normal',
  })}
>
  About
</NavLink>
```

---

## 6. Ordnerstruktur

```
src/
├── components/          wiederverwendbare Bausteine
│   ├── Layout.tsx       Haupt-Layout mit Header, NavBar, Outlet, Footer
│   ├── NavBar.tsx       Navigation mit NavLinks
│   └── AccountLayout.tsx  Layout für den Kontobereich
├── pages/               eine Komponente pro Route
│   ├── HomePage.tsx
│   ├── ProductsPage.tsx
│   ├── AboutPage.tsx
│   ├── ProfilePage.tsx
│   ├── OrdersPage.tsx
│   ├── SettingsPage.tsx
│   └── NotFoundPage.tsx
├── App.tsx              Routes-Konfiguration
├── main.tsx             BrowserRouter
└── index.css
```

| Ordner | Inhalt | Namenskonvention |
|--------|--------|------------------|
| `pages/` | Komponenten, die **einer Route** entsprechen | `…Page.tsx` |
| `components/` | Bausteine, die **mehrfach** oder **seitenübergreifend** verwendet werden | sprechender Name, z. B. `NavBar.tsx` |

---

## 7. Gesamtbeispiel

Das vollständige Beispiel aus diesen Unterlagen. Jede Seite ist hier bewusst minimal.

**`src/App.tsx`**

```tsx
// src/App.tsx
import type { JSX } from 'react';
import { Routes, Route } from 'react-router';
import Layout from './components/Layout';
import AccountLayout from './components/AccountLayout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import ProfilePage from './pages/ProfilePage';
import OrdersPage from './pages/OrdersPage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

function App(): JSX.Element {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="about" element={<AboutPage />} />

        <Route path="account" element={<AccountLayout />}>
          <Route index element={<ProfilePage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
```

**`src/pages/HomePage.tsx`** (alle anderen Seiten sind gleich aufgebaut)

```tsx
// src/pages/HomePage.tsx
import type { JSX } from 'react';

function HomePage(): JSX.Element {
  return <h2>Welcome to MiniShop</h2>;
}

export default HomePage;
```

**`src/pages/NotFoundPage.tsx`**

```tsx
// src/pages/NotFoundPage.tsx
import type { JSX } from 'react';
import { Link } from 'react-router';

function NotFoundPage(): JSX.Element {
  return (
    <section>
      <h2>404 – Page not found</h2>
      <p>Diese Seite gibt es leider nicht.</p>
      <Link to="/">Back to home</Link>
    </section>
  );
}

export default NotFoundPage;
```

**Was bei welcher URL angezeigt wird:**

| URL | Angezeigte Komponenten | Aktiver Link in der NavBar | Aktiver Link in der Unter-Navigation |
|-----|------------------------|---------------------------|--------------------------------------|
| `/` | Layout → HomePage | Home | – |
| `/products` | Layout → ProductsPage | Products | – |
| `/account` | Layout → AccountLayout → ProfilePage | Account | Profile |
| `/account/orders` | Layout → AccountLayout → OrdersPage | Account | Orders |
| `/gibtsnicht` | Layout → NotFoundPage | – | – |

> Diese Tabelle wurde mit dem Code oben überprüft.

---

## 8. Häufige Fehler

| ❌ Fehler | Folge | ✅ Lösung |
|----------|-------|----------|
| `BrowserRouter` fehlt | Fehlermeldung „… may be used only in the context of a `<Router>` component“ | App in `main.tsx` mit `<BrowserRouter>` umschließen |
| `<Outlet />` im Layout fehlt | nur das Layout wird angezeigt, keine Seite | `<Outlet />` an der Stelle für den Inhalt einfügen |
| `<a href="/about">` für interne Links | Seite lädt neu, State geht verloren | `<Link>` oder `<NavLink>` |
| `element={HomePage}` | TypeScript-Fehler | `element={<HomePage />}` |
| Kind-Route mit `path="/settings"` unter `path="account"` | Laufzeitfehler „Absolute route path … is not valid“ | relativer Pfad `path="settings"` |
| `className="active"` fest am NavLink | Link ist **immer** hervorgehoben | Standard-Klasse `active` nutzen oder `className`-Funktion |
| Übersichts-Link der Unter-Navigation ohne `end` | Link ist auch auf Unterseiten aktiv | `end` ergänzen |
| Keine `*`-Route | unbekannte URLs zeigen nur eine leere Seite | 404-Seite mit `path="*"` |
| Navigation in jede Seite kopiert | doppelter Code, flackert beim Seitenwechsel | Navigation ins **Layout** |

> **Hinweis zum Veröffentlichen:** Beim Entwickeln mit `npm run dev` funktioniert jede URL. Auf einem einfachen Webserver liefert ein direkter Aufruf von `/products` dagegen oft „404 Not Found“, weil es keine Datei `products.html` gibt. Der Server muss so eingestellt sein, dass er **für alle Pfade `index.html`** ausliefert (SPA-Fallback).

---

## 9. So baust Du Routing in Deine App ein

1. `npm install react-router`
2. In `main.tsx` die App mit `<BrowserRouter>` umschließen.
3. Ordner `pages/` anlegen, für jede Seite eine Komponente `…Page.tsx`.
4. `Layout.tsx` mit Header, Navigation, `<Outlet />` und Footer anlegen.
5. In `App.tsx` die `Routes` definieren: Layout-Route, `index`-Route, weitere Seiten, `*`-Route.
6. Navigation mit `NavLink` bauen, aktive Seite per CSS hervorheben.
7. Alle `<a href>` für interne Links durch `Link` ersetzen.
8. Testen: jede URL direkt eingeben, eine falsche URL eingeben, mit „Zurück“ navigieren.

---

## 10. Zusammenfassung und Ausblick

- In einer **SPA** bestimmt die **URL**, welche Komponente angezeigt wird, ohne die Seite neu zu laden.
- **`BrowserRouter`** umschließt die App, **`Routes`** enthält alle **`Route`**s mit `path` und `element={<… />}`.
- **`index`** = Startseite des Eltern-Pfads, **`path="*"`** = 404-Seite.
- Eine **Layout-Route** (ohne `path`) umschließt Seiten; **`<Outlet />`** zeigt die Seite der aktuellen URL.
- Layouts lassen sich **verschachteln**, jedes mit eigenem `<Outlet />`.
- Interne Links mit **`Link`**, Navigation mit **`NavLink`**: aktiver Link bekommt die Klasse `active` und `aria-current="page"`; mit `className`-Funktion eigene Klassen; mit **`end`** nur bei exakter URL aktiv.

**Ausblick auf den nächsten Sprint:**
- **`useParams`**: dynamische Routen wie `/products/:id` für Detailseiten
- **`useNavigate`**: per Code navigieren (Zurück-Button, Weiterleitung nach dem Absenden)
- **`useSearchParams`**: Filter und Sortierung in der URL

---

## Hilfreiche Links

- React Router – Declarative Mode: [reactrouter.com/start/declarative/installation](https://reactrouter.com/start/declarative/installation)
- React Router – Routing: [reactrouter.com/start/declarative/routing](https://reactrouter.com/start/declarative/routing)
- React Router – NavLink: [reactrouter.com/api/components/NavLink](https://reactrouter.com/api/components/NavLink)
