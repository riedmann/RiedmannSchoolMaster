# React mit TypeScript – Unterrichtsplan

> **Zielgruppe:** Lernende mit Grundkenntnissen in HTML, CSS und JavaScript (ES6+: `const`/`let`, Arrow Functions, Destructuring, Spread, `map`/`filter`, Promises/`async`-`await`). TypeScript-Grundlagen werden in Einheit 0 kompakt vermittelt.
> **Umfang:** 10 Einheiten à 90 Minuten + Abschlussprojekt
> **Werkzeuge:** Node.js (LTS), Vite (Template `react-ts`), VS Code, Browser mit React Developer Tools
> **Durchgängiges Projekt:** **„MiniShop“**, ein kleiner Onlineshop mit Produktliste, Detailseite und Warenkorb (Daten von der freien Test-API [dummyjson.com](https://dummyjson.com))

---

## Inhaltsverzeichnis

1. [Überblick über alle Einheiten](#überblick)
2. [Einheit 0 – Setup und TypeScript-Crashkurs](#einheit-0--setup-und-typescript-crashkurs)
3. [Einheit 1 – Was ist React? Komponenten und JSX](#einheit-1--was-ist-react-komponenten-und-jsx)
4. [Einheit 2 – Variablen, Ausdrücke, Bedingungen und Listen](#einheit-2--variablen-ausdrücke-bedingungen-und-listen)
5. [Einheit 3 – Props: Parameter an Komponenten übergeben](#einheit-3--props-parameter-an-komponenten-übergeben)
6. [Einheit 4 – Events und useState](#einheit-4--events-und-usestate)
7. [Einheit 5 – Formulare und State nach oben heben](#einheit-5--formulare-und-state-nach-oben-heben)
8. [Einheit 6 – useEffect und Daten laden](#einheit-6--useeffect-und-daten-laden)
9. [Einheit 7 – Routing mit React Router](#einheit-7--routing-mit-react-router)
10. [Einheit 8 – Parameter über Routen: URL-Parameter und Query-Strings](#einheit-8--parameter-über-routen-url-parameter-und-query-strings)
11. [Einheit 9 – Globaler State: Context und Zustand](#einheit-9--globaler-state-context-und-zustand)
12. [Einheit 10 – Custom Hooks, Best Practices und Ausblick](#einheit-10--custom-hooks-best-practices-und-ausblick)
13. [Abschlussprojekt](#abschlussprojekt)
14. [Spickzettel](#spickzettel)
15. [Ressourcen](#ressourcen)

---

## Überblick

| Nr. | Thema | Kernbegriffe | MiniShop-Meilenstein |
|-----|-------|--------------|----------------------|
| 0 | Setup und TypeScript | Vite, `tsconfig`, Typen, Interfaces, Unions, Generics | Leeres Projekt läuft, `types.ts` |
| 1 | Komponenten und JSX | Komponente, TSX, Export/Import | Header, Footer, Layout |
| 2 | Variablen und Darstellung | `{}`, Bedingungen, `map`, `key`, typisierte Arrays | Statische Produktliste |
| 3 | Props | Props-Typen, optionale Props, `ReactNode`, Callback-Typen | `ProductCard`-Komponente |
| 4 | Events und useState | `useState<T>`, Event-Typen, Immutability | Zähler „In den Warenkorb“ |
| 5 | Formulare | `ChangeEvent`, `FormEvent`, Lifting State Up | Such- und Filterleiste |
| 6 | useEffect | Side Effects, Dependency Array, Cleanup, typisiertes Fetch | Produkte von der API laden |
| 7 | Routing | `BrowserRouter`, `Routes`, `Link`, `Outlet` | Seiten: Home, Produkte, Warenkorb |
| 8 | Routenparameter | `useParams`, `useSearchParams`, `useNavigate` | Produkt-Detailseite `/products/:id` |
| 9 | Globaler State | Prop Drilling, typisierter Context, **Zustand** | Warenkorb global, `persist` |
| 10 | Custom Hooks und Ausblick | Generische Hooks, `useRef<T>`, Struktur, TanStack Query | `useFetch<T>`-Hook, Refactoring |
| – | Abschlussprojekt | alles | eigene App |

### Didaktischer Aufbau jeder Einheit (90 Min.)

| Phase | Dauer | Inhalt |
|-------|-------|--------|
| Einstieg | 10 Min. | Wiederholung, Motivation: welches Problem lösen wir heute? |
| Input | 25 Min. | Konzept erklären, Live-Coding |
| Geführte Übung | 20 Min. | Gemeinsam am MiniShop weiterbauen |
| Selbstständige Übung | 30 Min. | Aufgaben in Einzel- oder Partnerarbeit |
| Abschluss | 5 Min. | Zusammenfassung, Kontrollfragen, Ausblick |

---

## Einheit 0 – Setup und TypeScript-Crashkurs

**Dauer:** 90 Min.

### Lernziele
- Entwicklungsumgebung einrichten
- Ein React-TypeScript-Projekt mit Vite anlegen und starten
- Die wichtigsten TypeScript-Konzepte für React kennen
- Die zentralen Datentypen des MiniShops definieren

### Teil A – Setup

```bash
# Node-Version prüfen (LTS-Version empfohlen)
node -v
npm -v

# Projekt mit TypeScript-Template anlegen
npm create vite@latest minishop -- --template react-ts
cd minishop
npm install
npm run dev        # -> http://localhost:5173
```

**Projektstruktur:**

```
minishop/
├── index.html            # einzige HTML-Seite (Single Page Application)
├── package.json          # Abhängigkeiten und Skripte
├── tsconfig.json         # TypeScript-Konfiguration (verweist auf die beiden folgenden)
├── tsconfig.app.json     # Einstellungen für den App-Code in src/
├── tsconfig.node.json    # Einstellungen für vite.config.ts
├── vite.config.ts
└── src/
    ├── main.tsx          # Einstiegspunkt: hängt <App /> in den DOM
    ├── App.tsx           # Hauptkomponente
    └── index.css
```

```tsx
// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

> Das `!` (Non-Null Assertion) sagt TypeScript: „Ich weiß, dass dieses Element existiert.“ `getElementById` liefert sonst den Typ `HTMLElement | null`.

**Dateiendungen:**

| Endung | Inhalt |
|--------|--------|
| `.ts` | reiner TypeScript-Code (Typen, Stores, Hilfsfunktionen, Hooks ohne JSX) |
| `.tsx` | TypeScript **mit JSX** (Komponenten) |

**Typprüfung:** Vite selbst übersetzt TypeScript nur, prüft aber **keine Typen**. Typfehler zeigen VS Code und `npm run build` an (dort läuft `tsc -b`).

```bash
npx tsc -b        # nur Typprüfung ausführen
```

**Empfohlene VS-Code-Erweiterungen:** ES7+ React Snippets, Prettier, ESLint, Pretty TypeScript Errors
**Browser:** React Developer Tools (Chrome/Firefox)

### Teil B – TypeScript-Crashkurs für React

**Primitive Typen und Typinferenz:**

```ts
let title: string = 'Maus';
let price: number = 25.5;
let inStock: boolean = true;

let count = 0;          // TypeScript erkennt selbst: number (Typinferenz)
count = 'zehn';         // ❌ Fehler: Type 'string' is not assignable to type 'number'
```

> **Faustregel:** Typen dort angeben, wo TypeScript sie nicht selbst erkennen kann: bei Funktionsparametern, Props, leeren Arrays, API-Daten.

**Arrays und Objekte:**

```ts
const tags: string[] = ['neu', 'sale'];
const ids: Array<number> = [1, 2, 3];   // gleichwertig

const product: { id: number; title: string } = { id: 1, title: 'Maus' };
```

**`type` und `interface`:**

```ts
interface Product {
  id: number;
  title: string;
  price: number;
  description?: string;        // optional
  readonly sku: string;        // nicht veränderbar
}

type Category = {
  slug: string;
  name: string;
};
```

| | `interface` | `type` |
|---|---|---|
| Objektformen | ✅ | ✅ |
| Union-Typen (`A \| B`) | ❌ | ✅ |
| Erweitern | `extends` | `&` (Intersection) |
| Empfehlung | für Props und Datenobjekte üblich | für Unions und Hilfstypen |

> Im Kurs: **`interface` für Objekte, `type` für Unions**. Wichtiger als die Wahl ist, im Projekt einheitlich zu bleiben.

**Union- und Literal-Typen:**

```ts
type SortOrder = 'none' | 'asc' | 'desc';
type Status = 'idle' | 'loading' | 'success' | 'error';

let sort: SortOrder = 'asc';
sort = 'random';   // ❌ Fehler
```

**Funktionen:**

```ts
function formatPrice(price: number, currency = '€'): string {
  return `${price.toFixed(2)} ${currency}`;
}

const add = (a: number, b: number): number => a + b;

// Funktionstyp
type ClickHandler = (id: number) => void;
```

**`null`, `undefined` und Optional Chaining:**

```ts
let selected: Product | null = null;

selected.title;           // ❌ Fehler: 'selected' is possibly 'null'
selected?.title;          // ✅ undefined, falls null
selected?.title ?? '–';   // ✅ mit Standardwert
```

**Generics – Typen als Parameter:**

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const n = first([1, 2, 3]);         // T = number
const s = first(['a', 'b']);        // T = string
```

Generics begegnen uns in React ständig: `useState<T>`, `useRef<T>`, `useFetch<T>`, `create<T>()`.

**Nützliche Utility-Types:**

| Utility | Bedeutung | Beispiel |
|---------|-----------|----------|
| `Partial<T>` | alle Felder optional | Update-Objekte |
| `Pick<T, K>` | nur bestimmte Felder | `Pick<Product, 'id' \| 'title'>` |
| `Omit<T, K>` | bestimmte Felder weglassen | `Omit<CartItem, 'qty'>` |
| `Record<K, V>` | Objekt mit Schlüsseln K und Werten V | `Record<string, number>` |

**`any` vs. `unknown`:**

```ts
let a: any = 'x';       // ❌ schaltet die Typprüfung ab – vermeiden!
let u: unknown = 'x';   // ✅ sicher: muss vor Verwendung geprüft werden
if (typeof u === 'string') u.toUpperCase();
```

**Type-only Imports:** Im Vite-Template ist `verbatimModuleSyntax` aktiv. Typen werden deshalb mit `import type` importiert:

```ts
import type { Product } from './types';
```

### MiniShop-Meilenstein: zentrale Typen

```ts
// src/types.ts
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export interface CartItem extends Pick<Product, 'id' | 'title' | 'price' | 'thumbnail'> {
  qty: number;
}

export type SortOrder = 'none' | 'asc' | 'desc';
```

### Hinweis für Lehrende
`create-react-app` ist veraltet und wird nicht mehr empfohlen. Vite ist schnell und einfach. Für größere Projekte empfiehlt das React-Team Frameworks wie Next.js oder React Router im Framework-Modus (Ausblick in Einheit 10). Im Kurs wird mit `"strict": true` gearbeitet (Standard im Vite-Template); `any` ist tabu.

### Übungen
1. Definiere ein Interface `User` mit `id`, `name`, `email` und optionalem `phone`.
2. Definiere einen Typ `PaymentMethod` als Union aus `'card'`, `'paypal'` und `'invoice'`.
3. Schreibe eine generische Funktion `last<T>(items: T[]): T | undefined`.
4. Was liefert TypeScript als Typ für `const x = [1, 'a']`? Prüfe es mit Mouseover in VS Code.

---

## Einheit 1 – Was ist React? Komponenten und JSX

### Lernziele
- Erklären, was React ist und welches Problem es löst
- Funktionskomponenten in TypeScript schreiben
- JSX-Regeln anwenden
- Komponenten in eigene Dateien auslagern (Export/Import)

### Input

**Was ist React?**
- JavaScript-**Bibliothek** zum Bauen von Benutzeroberflächen (von Meta, Open Source)
- **Komponentenbasiert:** Die UI wird aus kleinen, wiederverwendbaren Bausteinen zusammengesetzt.
- **Deklarativ:** Man beschreibt, *wie die UI aussehen soll*, React kümmert sich ums *Wie* der DOM-Änderungen.
- **Virtual DOM:** React vergleicht den neuen mit dem alten Zustand und aktualisiert nur, was sich geändert hat.

**Imperativ vs. deklarativ:**

```ts
// Imperativ (Vanilla TS) – Schritt für Schritt
const h1 = document.createElement('h1');
h1.textContent = 'Hallo';
document.body.appendChild(h1);
```

```tsx
// Deklarativ (React) – beschreibe das Ergebnis
function Greeting() {
  return <h1>Hallo</h1>;
}
```

**Eine Komponente ist eine Funktion, die JSX zurückgibt:**

```tsx
// src/components/Header.tsx
function Header() {
  return (
    <header className="header">
      <h1>MiniShop</h1>
      <nav>Home | Produkte | Warenkorb</nav>
    </header>
  );
}

export default Header;
```

Der Rückgabetyp wird automatisch erkannt. Eine explizite Angabe ist nicht nötig.

> **Hinweis zu `React.FC`:** In älterem Code findet man `const Header: React.FC = () => …`. Heute schreibt man Komponenten meist als **normale Funktionen** mit typisierten Props (siehe Einheit 3).

**JSX-Regeln:**

| Regel | Beispiel |
|-------|----------|
| Komponentennamen beginnen mit **Großbuchstaben** | `<Header />`, nicht `<header />` (das wäre HTML) |
| Genau **ein Wurzelelement**, ggf. Fragment `<>…</>` | `return <><h1/><p/></>;` |
| Alle Tags müssen **geschlossen** werden | `<img />`, `<br />`, `<input />` |
| `class` → **`className`**, `for` → **`htmlFor`** | `<label htmlFor="email" className="lbl">` |
| Attribute in **camelCase** | `onClick`, `tabIndex`, `maxLength` |
| `style` erwartet ein **Objekt** | `style={{ color: 'red', fontSize: 16 }}` |
| Kommentare in `{/* … */}` | `{/* Navigation */}` |

**TypeScript hilft bei JSX:** Tippfehler in Attributen werden sofort erkannt.

```tsx
<img src="logo.png" alt="Logo" widht={100} />
// ❌ Property 'widht' does not exist … Did you mean 'width'?
```

**Komponenten zusammensetzen:**

```tsx
// App.tsx
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <p>Willkommen im MiniShop!</p>
      </main>
      <Footer />
    </>
  );
}

export default App;
```

### MiniShop-Meilenstein
Ordner `src/components/` anlegen mit `Header.tsx` und `Footer.tsx` (Footer mit © und aktuellem Jahr).

### Übungen
1. Erstelle eine Komponente `Welcome`, die eine Überschrift und einen kurzen Text anzeigt.
2. Wandle folgendes HTML in gültiges TSX um:
   ```html
   <div class="box"><label for="name">Name</label><input type="text"><br><img src="logo.png"></div>
   ```
3. Baue eine Komponente `Layout`, die `Header`, einen leeren `main`-Bereich und `Footer` enthält.

### Kontrollfragen
- Warum müssen Komponentennamen mit einem Großbuchstaben beginnen?
- Was ist ein Fragment und wozu braucht man es?
- Was ist der Unterschied zwischen `.ts`- und `.tsx`-Dateien?

---

## Einheit 2 – Variablen, Ausdrücke, Bedingungen und Listen

### Lernziele
- Ausdrücke in JSX einbetten
- Inhalte bedingt anzeigen
- Typisierte Listen mit `map()` rendern und den Zweck von `key` erklären

### Input

**Variablen und Ausdrücke mit `{ }`:**

```tsx
function ProductInfo() {
  const name = 'Kopfhörer';
  const price = 79.9;
  const inStock = true;
  const discount = 0.1;

  return (
    <div>
      <h2>{name.toUpperCase()}</h2>
      <p>Preis: {price.toFixed(2)} €</p>
      <p>Mit Rabatt: {(price * (1 - discount)).toFixed(2)} €</p>
      <p>Status: {inStock ? 'Lieferbar' : 'Ausverkauft'}</p>
    </div>
  );
}
```

In `{ }` darf jeder **Ausdruck** stehen (etwas, das einen Wert ergibt), aber **keine Anweisung** (`if`, `for`, `const x = …`).

**Wichtig – normale Variablen sind kein State:**

```tsx
function Counter() {
  let count = 0;                 // wird bei jedem Rendern neu auf 0 gesetzt
  return <button onClick={() => count++}>{count}</button>;   // Anzeige ändert sich NICHT
}
```

→ Überleitung zu `useState` in Einheit 4.

**Bedingtes Rendern – drei Varianten:**

```tsx
// 1. if vor dem return (TypeScript "verengt" danach den Typ: product ist nicht mehr null)
if (!product) return <p>Kein Produkt gefunden.</p>;

// 2. Ternärer Operator (entweder / oder)
{inStock ? <button>Kaufen</button> : <span>Ausverkauft</span>}

// 3. Logisches && (nur anzeigen, wenn wahr)
{discount > 0 && <span className="badge">-{discount * 100}%</span>}
```

⚠ **Falle bei `&&`:** `{items.length && <List />}` zeigt bei leerer Liste eine **0** an. Besser: `{items.length > 0 && <List />}`.

**Typisierte Listen rendern mit `map()`:**

```tsx
// src/data/products.ts
import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 1, title: 'Kopfhörer', description: 'Over-Ear, kabellos', category: 'audio',
    price: 79.9, discountPercentage: 10, rating: 4.5, stock: 12,
    thumbnail: '/img/headphones.jpg', images: [],
  },
  // …
];
```

```tsx
import { products } from '../data/products';

function ProductList() {
  return (
    <ul>
      {products.map((p) => (          // p ist automatisch vom Typ Product
        <li key={p.id}>
          {p.title} – {p.price.toFixed(2)} €
        </li>
      ))}
    </ul>
  );
}
```

Dank `Product[]` schlägt TypeScript beim Tippen von `p.` alle Felder vor und meldet Tippfehler wie `p.titel`.

**Warum `key`?**
React braucht einen **stabilen, eindeutigen** Schlüssel, um Listenelemente beim Neu-Rendern zuzuordnen.
- ✅ Datenbank-IDs, eindeutige Werte
- ⚠ Index (`key={index}`) nur bei statischen Listen, die nie sortiert, gefiltert oder verändert werden
- ❌ `Math.random()`: erzeugt bei jedem Rendern neue Keys

**Filtern und Sortieren vor dem Rendern:**

```ts
const cheap = products
  .filter((p) => p.price < 50)
  .sort((a, b) => a.price - b.price);
```

### MiniShop-Meilenstein
Datei `src/data/products.ts` mit 6 typisierten Beispielprodukten. Produktliste rendern, „Ausverkauft“ anzeigen bei `stock === 0`.

### Übungen
1. Zeige die Anzahl der Produkte und den Gesamtwert aller Produkte an (`reduce`).
2. Zeige nur Produkte der Kategorie „audio“.
3. Markiere Produkte über 50 € mit einem „Premium“-Badge.
4. Zeige „Keine Produkte vorhanden“, wenn das Array leer ist.
5. Entferne absichtlich ein Pflichtfeld aus einem Produkt. Welche Fehlermeldung zeigt TypeScript?

### Kontrollfragen
- Was ist der Unterschied zwischen einem Ausdruck und einer Anweisung?
- Warum ändert sich die Anzeige nicht, wenn man eine normale Variable verändert?
- Warum ist `key={index}` problematisch, wenn Listen sortiert werden?

---

## Einheit 3 – Props: Parameter an Komponenten übergeben

### Lernziele
- Props mit einem Interface typisieren
- Optionale Props und Standardwerte verwenden
- `children` mit `ReactNode` typisieren
- Funktionen als Props übergeben und typisieren (Callbacks: Kind → Eltern)

### Input

**Props = Parameter einer Komponente.** Sie fließen **von oben nach unten** (Eltern → Kind) und sind **schreibgeschützt**. In TypeScript beschreibt ein Interface, welche Props erlaubt sind.

```tsx
// src/components/ProductCard.tsx
interface ProductCardProps {
  title: string;
  price: number;
  image: string;
  inStock?: boolean;          // optional
}

function ProductCard({ title, price, image, inStock = true }: ProductCardProps) {
  return (
    <article className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{price.toFixed(2)} €</p>
      {!inStock && <span className="sold-out">Ausverkauft</span>}
    </article>
  );
}

export default ProductCard;
```

```tsx
// Elternkomponente
import type { Product } from '../types';

interface ProductListProps {
  products: Product[];
}

function ProductList({ products }: ProductListProps) {
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          title={p.title}
          price={p.price}
          image={p.thumbnail}
          inStock={p.stock > 0}
        />
      ))}
    </div>
  );
}
```

**TypeScript prüft jeden Aufruf:**

```tsx
<ProductCard title="Maus" image="m.jpg" />
// ❌ Property 'price' is missing in type …

<ProductCard title="Maus" price="25" image="m.jpg" />
// ❌ Type 'string' is not assignable to type 'number'
```

**Ganzes Objekt übergeben** (oft einfacher):

```tsx
interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) { … }

<ProductCard key={p.id} product={p} />
```

**Welche Werte können Props sein?**

| Typ | Prop-Typ | Beispiel |
|-----|----------|----------|
| String, Zahl, Boolean | `string`, `number`, `boolean` | `price={25.5}` |
| Union | `'primary' \| 'secondary'` | `variant="primary"` |
| Objekt, Array | `Product`, `string[]` | `tags={['neu']}` |
| Funktion | `(id: number) => void` | `onAdd={handleAdd}` |
| JSX / Inhalt | `ReactNode` | `icon={<StarIcon />}` |

**`children` – Inhalt zwischen den Tags:**

```tsx
import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;          // alles, was React darstellen kann
}

function Card({ title, children }: CardProps) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <div className="card-body">{children}</div>
    </section>
  );
}

<Card title="Hinweis">
  <p>Versandkostenfrei ab 50 €!</p>
</Card>
```

**Callbacks – das Kind meldet etwas an die Eltern:**

```tsx
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;    // Funktionstyp
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article>
      <h3>{product.title}</h3>
      <button onClick={() => onAddToCart(product)}>In den Warenkorb</button>
    </article>
  );
}

function ProductList({ products }: { products: Product[] }) {
  function handleAdd(product: Product) {
    console.log('Hinzugefügt:', product.title);
  }
  return products.map((p) => (
    <ProductCard key={p.id} product={p} onAddToCart={handleAdd} />
  ));
}
```

> **Merke:** Daten fließen über Props **nach unten**, Ereignisse über Callback-Props **nach oben** („Data down, events up“).

**Wiederverwendbarer Button – native HTML-Props übernehmen:**

```tsx
import type { ComponentProps } from 'react';

interface ButtonProps extends ComponentProps<'button'> {
  variant?: 'primary' | 'secondary';
}

function Button({ variant = 'primary', className = '', ...rest }: ButtonProps) {
  return <button className={`btn btn-${variant} ${className}`} {...rest} />;
}

// alle normalen button-Attribute funktionieren weiterhin, typgeprüft:
<Button variant="secondary" onClick={…} disabled>Abbrechen</Button>
```

**Props niemals verändern:**

```tsx
function ProductCard(props: ProductCardProps) {
  props.product = …;   // ❌ Props sind read-only
}
```

### MiniShop-Meilenstein
Komponente `ProductCard` mit `ProductCardProps` erstellen, `ProductList` nutzt sie. Wiederverwendbare `Button`-Komponente wie oben.

### Übungen
1. Erstelle eine Komponente `PriceTag` mit den Props `price: number` und optional `currency?: string` (Standard `'€'`).
2. Erstelle eine `Badge`-Komponente mit `children: ReactNode` und `color: 'red' | 'green' | 'gray'`.
3. Füge `ProductCard` einen Button „Merken“ hinzu, der `onFavorite(id: number)` aufruft.

### Kontrollfragen
- In welche Richtung fließen Props?
- Wie typisiert man eine Funktion als Prop?
- Welchen Typ hat `children`?

---

## Einheit 4 – Events und useState

### Lernziele
- Auf Benutzerereignisse reagieren und Event-Typen kennen
- Zustand mit `useState<T>` verwalten
- Verstehen, wann und warum React neu rendert
- State **unveränderlich** (immutable) aktualisieren

### Input

**Events:**

```tsx
import type { MouseEvent } from 'react';

function Demo() {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    console.log('Geklickt!', event.currentTarget.textContent);
  }

  return (
    <>
      <button onClick={handleClick}>Klick mich</button>       {/* Referenz übergeben */}
      <button onClick={() => alert('Hi')}>Hallo</button>      {/* Inline – Typ wird erkannt */}
      {/* ❌ onClick={handleClick()} – wird sofort beim Rendern aufgerufen! */}
    </>
  );
}
```

> **Tipp:** Bei Inline-Handlern erkennt TypeScript den Event-Typ automatisch. Für ausgelagerte Handler: Mouseover über `onClick` in VS Code zeigt den passenden Typ.

**useState – Komponenten bekommen ein Gedächtnis:**

```tsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);   // Typ number wird aus dem Startwert erkannt

  return (
    <div>
      <p>Anzahl: {count}</p>
      <button onClick={() => setCount(count - 1)} disabled={count === 0}>−</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
```

**Wann muss der Typ angegeben werden?**

```tsx
const [count, setCount] = useState(0);                     // ✅ number – automatisch
const [name, setName] = useState('');                      // ✅ string – automatisch

const [items, setItems] = useState<CartItem[]>([]);        // ❗ leeres Array -> sonst never[]
const [user, setUser] = useState<User | null>(null);       // ❗ null als Startwert
const [sort, setSort] = useState<SortOrder>('none');       // ❗ Union statt nur string
```

**Was passiert beim Aufruf von `setCount`?**

```mermaid
flowchart LR
    A[Klick] --> B[setCount aufrufen]
    B --> C[React merkt sich neuen Wert]
    C --> D[Komponente wird neu ausgeführt<br/>Re-Render]
    D --> E[Neues JSX]
    E --> F[React aktualisiert<br/>nur geänderte DOM-Teile]
```

**Regeln für Hooks:**
1. Hooks nur **auf oberster Ebene** einer Komponente aufrufen, nicht in `if`, Schleifen oder verschachtelten Funktionen.
2. Hooks nur in **React-Komponenten** oder **Custom Hooks** aufrufen.

**State ist ein Schnappschuss – die Updater-Funktion:**

```tsx
function handleTriple() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);   // Ergebnis: +1, nicht +3! count ist in diesem Render fix.
}

function handleTripleCorrect() {
  setCount((c) => c + 1);
  setCount((c) => c + 1);
  setCount((c) => c + 1);   // Ergebnis: +3
}
```

> **Faustregel:** Hängt der neue Wert vom alten ab → Updater-Funktion `prev => …` verwenden.

**Objekte und Arrays im State – immer neue Kopien erzeugen:**

```tsx
interface User { name: string; age: number; }
const [user, setUser] = useState<User>({ name: 'Anna', age: 30 });

// ❌ Mutation – React erkennt keine Änderung
user.age = 31;
setUser(user);

// ✅ Neues Objekt mit Spread
setUser({ ...user, age: 31 });
```

```tsx
const [items, setItems] = useState<CartItem[]>([]);

setItems([...items, newItem]);                                              // hinzufügen
setItems(items.filter((i) => i.id !== id));                                 // entfernen
setItems(items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));   // ändern
```

| Operation | ❌ Mutierend | ✅ Unveränderlich |
|-----------|-------------|-------------------|
| Hinzufügen | `push`, `unshift` | `[...arr, x]` |
| Entfernen | `splice`, `pop` | `filter` |
| Ändern | `arr[i] = x` | `map` |
| Sortieren | `sort`, `reverse` | `[...arr].sort()` |

> **TypeScript-Hilfe:** Mit `readonly CartItem[]` bzw. `ReadonlyArray<CartItem>` meldet TypeScript Mutationen wie `push` sofort als Fehler.

### MiniShop-Meilenstein
Lokaler Warenkorb in `App`: `const [cart, setCart] = useState<CartItem[]>([])`. „In den Warenkorb“ fügt hinzu oder erhöht die Menge. Im Header wird die Anzahl der Artikel angezeigt.

```tsx
function addToCart(product: Product) {
  setCart((prev) => {
    const existing = prev.find((i) => i.id === product.id);
    if (existing) {
      return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
    }
    const { id, title, price, thumbnail } = product;
    return [...prev, { id, title, price, thumbnail, qty: 1 }];
  });
}
```

### Übungen
1. Baue einen Like-Button, der zwischen ♡ und ♥ wechselt (`useState<boolean>`).
2. Baue einen Mengenwähler (1–10) für die `ProductCard`.
3. Implementiere „Artikel entfernen“ und „Menge ändern“ im Warenkorb.
4. **Knobelaufgabe:** Warum zeigt `console.log(count)` direkt nach `setCount(count + 1)` noch den alten Wert?
5. Was passiert, wenn du `useState([])` ohne Typ schreibst und dann ein Produkt hinzufügst?

### Kontrollfragen
- Warum braucht man `useState` statt einer normalen Variable?
- Wann muss man bei `useState` den Typ explizit angeben?
- Was ist der Unterschied zwischen `setCount(count + 1)` und `setCount(c => c + 1)`?
- Warum darf man State-Objekte nicht direkt verändern?

---

## Einheit 5 – Formulare und State nach oben heben

### Lernziele
- Kontrollierte Eingabefelder (Controlled Components) bauen und Events typisieren
- Formulare absenden und validieren
- State in die gemeinsame Elternkomponente verschieben (*Lifting State Up*)
- Abgeleitete Werte berechnen statt zusätzlichen State anzulegen

### Input

**Controlled Input – der State ist die „Single Source of Truth“:**

```tsx
function SearchBar() {
  const [query, setQuery] = useState('');

  return (
    <input
      type="search"
      value={query}                               // State → Input
      onChange={(e) => setQuery(e.target.value)}  // Input → State
      placeholder="Produkte suchen…"
    />
  );
}
```

**Wichtige Event-Typen:**

| Event | Typ |
|-------|-----|
| Klick | `MouseEvent<HTMLButtonElement>` |
| Eingabe in Input | `ChangeEvent<HTMLInputElement>` |
| Auswahl in Select | `ChangeEvent<HTMLSelectElement>` |
| Textarea | `ChangeEvent<HTMLTextAreaElement>` |
| Formular absenden | `FormEvent<HTMLFormElement>` |
| Tastatur | `KeyboardEvent<HTMLInputElement>` |

**Formular mit mehreren Feldern:**

```tsx
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

interface ContactFormData {
  name: string;
  email: string;
  newsletter: boolean;
}

function ContactForm() {
  const [form, setForm] = useState<ContactFormData>({ name: '', email: '', newsletter: false });
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();                       // verhindert Seiten-Reload
    if (!form.email.includes('@')) {
      setError('Bitte gültige E-Mail eingeben');
      return;
    }
    setError(null);
    console.log('Senden:', form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} />
      <input name="email" type="email" value={form.email} onChange={handleChange} />
      <label>
        <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} />
        Newsletter
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit">Absenden</button>
    </form>
  );
}
```

**Lifting State Up – zwei Geschwister brauchen denselben State:**

Problem: `SearchBar` kennt den Suchbegriff, aber `ProductList` muss filtern.
Lösung: State in die **gemeinsame Elternkomponente** verschieben und über Props verteilen.

```mermaid
flowchart TD
    P["ProductsPage<br/>query, setQuery"] -->|"value, onChange"| S[SearchBar]
    P -->|"gefilterte products"| L[ProductList]
```

```tsx
import type { Product } from '../types';

interface ProductsPageProps {
  products: Product[];
}

function ProductsPage({ products }: ProductsPageProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('alle');

  // Abgeleiteter Wert – KEIN eigener State nötig!
  const visible = products.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) &&
      (category === 'alle' || p.category === category)
  );

  return (
    <>
      <SearchBar value={query} onChange={setQuery} />
      <CategoryFilter value={category} onChange={setCategory} />
      <p>{visible.length} Treffer</p>
      <ProductList products={visible} />
    </>
  );
}

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

function SearchBar({ value, onChange }: SearchBarProps) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />;
}
```

**Select mit Union-Typ:**

```tsx
import type { SortOrder } from '../types';

const [sort, setSort] = useState<SortOrder>('none');

<select value={sort} onChange={(e) => setSort(e.target.value as SortOrder)}>
  <option value="none">Unsortiert</option>
  <option value="asc">Preis aufsteigend</option>
  <option value="desc">Preis absteigend</option>
</select>
```

> `e.target.value` ist immer `string`. Mit `as SortOrder` sagen wir TypeScript, dass nur gültige Werte möglich sind. Das ist hier vertretbar, weil die Optionen fest vorgegeben sind.

> **Merke:** Was sich aus vorhandenem State oder Props **berechnen** lässt, gehört **nicht** in eigenen State (z. B. gefilterte Liste, Summe, Anzahl).

### MiniShop-Meilenstein
Suchfeld und Kategorie-Dropdown filtern die Produktliste. Sortierung nach Preis auf- und absteigend.

### Übungen
1. Erweitere die Filter um einen Preisbereich (min/max). Achtung: `e.target.value` ist ein String, also `Number(...)` verwenden.
2. Baue ein Formular „Produktbewertung“ mit Sternen (`rating: 1 | 2 | 3 | 4 | 5`) und Kommentar, inklusive Validierung.
3. Berechne die Warenkorbsumme als abgeleiteten Wert.

### Kontrollfragen
- Was ist eine Controlled Component?
- Welcher Typ gehört zu `onChange` eines `<input>`, welcher zu `onSubmit` eines `<form>`?
- Wozu dient `e.preventDefault()`?
- Wann sollte State „nach oben gehoben“ werden?

---

## Einheit 6 – useEffect und Daten laden

### Lernziele
- Erklären, was Seiteneffekte (Side Effects) sind
- `useEffect` mit dem passenden Dependency Array einsetzen
- Aufräumfunktionen (Cleanup) schreiben
- Daten typisiert von einer API laden, inklusive Lade- und Fehlerzustand

### Input

**Was sind Seiteneffekte?** Alles, was **außerhalb** des reinen Renderns passiert:
- Daten laden (fetch)
- Timer (`setInterval`, `setTimeout`)
- Event-Listener am `window`/`document`
- `document.title` ändern, `localStorage` schreiben
- Verbindungen (WebSocket)

**Syntax:**

```tsx
useEffect(() => {
  // Effekt
  return () => {
    // optional: Aufräumen (Cleanup)
  };
}, [abhaengigkeiten]);
```

**Das Dependency Array entscheidet, wann der Effekt läuft:**

| Dependency Array | Effekt läuft … |
|------------------|----------------|
| *kein Array* | nach **jedem** Rendern (selten sinnvoll) |
| `[]` | **einmal** nach dem ersten Rendern (Mount) |
| `[a, b]` | nach dem ersten Rendern und immer, wenn sich `a` oder `b` ändert |

**Beispiel 1 – Dokumenttitel:**

```tsx
useEffect(() => {
  document.title = `Warenkorb (${cart.length})`;
}, [cart.length]);
```

**Beispiel 2 – Timer mit Cleanup:**

```tsx
function Clock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);     // wird beim Unmount aufgerufen
  }, []);

  return <p>{time.toLocaleTimeString('de-AT')}</p>;
}
```

**Beispiel 3 – Daten typisiert laden (MiniShop):**

```tsx
import { useEffect, useState } from 'react';
import type { Product, ProductsResponse } from '../types';

function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch('https://dummyjson.com/products?limit=30', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: ProductsResponse = await res.json();
        setProducts(data.products);
      } catch (err) {
        // err ist vom Typ unknown -> erst prüfen
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();    // Anfrage abbrechen, wenn Komponente verschwindet
  }, []);

  if (loading) return <p>Lade Produkte…</p>;
  if (error) return <p className="error">Fehler: {error}</p>;
  return <ProductList products={products} />;
}
```

> ⚠ Die Effekt-Funktion selbst darf **nicht** `async` sein. Stattdessen eine `async`-Funktion **darin** definieren und aufrufen. TypeScript meldet das sogar als Fehler, weil ein Effekt nur eine Cleanup-Funktion oder nichts zurückgeben darf, kein Promise.

> ⚠ **Wichtig zu Typen und APIs:** `const data: ProductsResponse = await res.json()` ist eine **Behauptung**, keine Prüfung. `res.json()` liefert `any`. Liefert die API etwas anderes, merkt TypeScript das zur Laufzeit nicht. Für echte Validierung eignet sich **Zod** (siehe Einheit 10).

**Warum läuft mein Effekt zweimal?**
Im Entwicklungsmodus führt `<StrictMode>` Effekte absichtlich **zweimal** aus (Mount → Unmount → Mount), um fehlende Cleanups aufzudecken. Im Produktions-Build passiert das nicht.

**Häufige Fehler:**

| Fehler | Folge | Lösung |
|--------|-------|--------|
| State im Effekt setzen ohne Dependency Array | Endlosschleife | Dependency Array angeben |
| Objekt/Array als Dependency, das bei jedem Render neu erzeugt wird | Effekt läuft ständig | primitive Werte als Dependency, `useMemo` |
| Fehlende Dependencies | veraltete Werte („stale closure“) | ESLint-Regel `react-hooks/exhaustive-deps` beachten |
| Kein Cleanup | Memory Leaks, doppelte Listener | `return () => …` |

**Brauche ich überhaupt einen Effekt?**
Nicht für: abgeleitete Werte (direkt berechnen), Reaktion auf Klicks (gehört in den Event-Handler). Effekte sind für die **Synchronisation mit externen Systemen**.

### MiniShop-Meilenstein
Produkte von `https://dummyjson.com/products` laden, mit Ladeanzeige und Fehlermeldung. Kategorien von `https://dummyjson.com/products/categories` laden (Typ `Category[]`).

### Übungen
1. Zeige im Browser-Tab die Anzahl der Warenkorb-Artikel an.
2. Lade die Suchergebnisse über `https://dummyjson.com/products/search?q=…`, sobald sich der Suchbegriff ändert.
3. **Bonus:** Füge eine Verzögerung (Debounce, 400 ms) hinzu, damit nicht bei jedem Tastendruck eine Anfrage gesendet wird.
4. Speichere den Warenkorb in `localStorage` und lade ihn beim Start. Wie typisierst du das Ergebnis von `JSON.parse`?
5. Ersetze die drei States `loading`, `error`, `products` durch **einen** State mit dem Typ:
   ```ts
   type LoadState =
     | { status: 'loading' }
     | { status: 'error'; message: string }
     | { status: 'success'; products: Product[] };
   ```
   Welche Vorteile hat diese *Discriminated Union*?

### Kontrollfragen
- Was bewirken `[]`, `[x]` und kein Dependency Array?
- Wozu dient die Cleanup-Funktion?
- Warum ist `catch (err)` in TypeScript vom Typ `unknown`?
- Warum garantiert der Typ `ProductsResponse` nicht, dass die API-Daten stimmen?

---

## Einheit 7 – Routing mit React Router

### Lernziele
- Erklären, wie Routing in einer Single Page Application funktioniert
- Routen definieren und mit `Link`/`NavLink` navigieren
- Gemeinsame Layouts mit verschachtelten Routen und `<Outlet />` bauen
- Eine 404-Seite einrichten

### Input

**SPA-Routing:** Es gibt nur **eine** HTML-Seite. React Router liest die URL und entscheidet, **welche Komponente** angezeigt wird, ohne die Seite neu zu laden.

```bash
npm install react-router
```

React Router bringt seine TypeScript-Typen bereits mit, ein zusätzliches `@types`-Paket ist nicht nötig.

**Routen definieren:**

```tsx
// main.tsx
import { BrowserRouter } from 'react-router';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

```tsx
// App.tsx
import { Routes, Route } from 'react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>                       {/* gemeinsames Layout */}
        <Route index element={<HomePage />} />           {/* "/" */}
        <Route path="products" element={<ProductsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />    {/* alles andere */}
      </Route>
    </Routes>
  );
}

export default App;
```

**Layout mit `<Outlet />`:**

```tsx
// src/components/Layout.tsx
import { Outlet, NavLink } from 'react-router';

function Layout() {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Produkte</NavLink>
          <NavLink to="/cart">Warenkorb</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />          {/* hier wird die aktuelle Unterseite eingesetzt */}
      </main>
      <footer>© MiniShop</footer>
    </>
  );
}

export default Layout;
```

**`Link` vs. `<a>` vs. `NavLink`:**

| Element | Verhalten |
|---------|-----------|
| `<a href="/cart">` | ❌ lädt die **ganze Seite neu**, State geht verloren |
| `<Link to="/cart">` | ✅ Navigation ohne Reload |
| `<NavLink to="/cart">` | ✅ wie `Link`, setzt zusätzlich die Klasse `active` für die aktuelle Seite |

```css
nav a.active { font-weight: bold; border-bottom: 2px solid; }
```

`NavLink` akzeptiert auch eine Funktion, deren Parameter typisiert ist:

```tsx
<NavLink to="/cart" className={({ isActive }) => (isActive ? 'nav-active' : 'nav')}>
  Warenkorb
</NavLink>
```

**Ordnerstruktur:**

```
src/
├── components/   # wiederverwendbare Bausteine (Button, ProductCard, Layout)
├── pages/        # eine Komponente pro Route (HomePage, ProductsPage …)
├── data/
├── types.ts
└── App.tsx
```

### MiniShop-Meilenstein
Seiten Home, Produkte, Warenkorb und 404 anlegen, mit gemeinsamem Layout und aktiver Navigation.

### Übungen
1. Füge eine Seite „Über uns“ unter `/about` hinzu.
2. Gestalte eine ansprechende 404-Seite mit Link zurück zur Startseite.
3. Erstelle einen Bereich `/account` mit den Unterseiten `/account/orders` und `/account/settings` (verschachtelte Routen mit eigenem `Outlet`).

### Kontrollfragen
- Warum darf man für interne Navigation kein `<a href>` verwenden?
- Wozu dient `<Outlet />`?
- Was bewirkt `path="*"`?

---

## Einheit 8 – Parameter über Routen: URL-Parameter und Query-Strings

### Lernziele
- Dynamische Routen mit URL-Parametern anlegen (`/products/:id`)
- Parameter typisiert mit `useParams` auslesen
- Filter und Sortierung über Query-Strings mit `useSearchParams` abbilden
- Programmatisch navigieren mit `useNavigate`
- Die verschiedenen Wege der Parameterübergabe vergleichen

### Input

**Überblick: Wie können Daten weitergegeben werden?**

| Weg | Beispiel | Geeignet für |
|-----|----------|--------------|
| **Props** | `<ProductCard product={p} />` | Eltern → Kind |
| **URL-Parameter** | `/products/42` | Identität einer Ressource (welches Produkt?) |
| **Query-Parameter** | `/products?category=laptops&sort=asc` | Filter, Suche, Sortierung, Seitennummer |
| **Navigation State** | `navigate('/thanks', { state: { orderId } })` | einmalige, nicht teilbare Infos |
| **Globaler State** | Context, Zustand | Daten, die viele Komponenten brauchen (Einheit 9) |

> **Vorteil von URL- und Query-Parametern:** Die Seite ist **teilbar, als Lesezeichen speicherbar** und übersteht einen Reload.

**URL-Parameter:**

```tsx
// App.tsx
<Route path="products" element={<ProductsPage />} />
<Route path="products/:id" element={<ProductDetailPage />} />
```

```tsx
// ProductCard.tsx – Link zur Detailseite
import { Link } from 'react-router';

<Link to={`/products/${product.id}`}>{product.title}</Link>
```

```tsx
// pages/ProductDetailPage.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import type { Product } from '../types';

function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();   // ⚠ Typ: string | undefined
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setProduct(null);
    setError(null);

    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Produkt nicht gefunden');
        return res.json() as Promise<Product>;
      })
      .then(setProduct)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Unbekannter Fehler'));
  }, [id]);                              // neu laden, wenn sich die ID ändert!

  if (error) return <p>{error}</p>;
  if (!product) return <p>Lade…</p>;

  return (
    <article>
      <button onClick={() => navigate(-1)}>← Zurück</button>
      <h1>{product.title}</h1>
      <img src={product.thumbnail} alt={product.title} />
      <p>{product.description}</p>
      <p><strong>{product.price.toFixed(2)} €</strong></p>
    </article>
  );
}

export default ProductDetailPage;
```

> **Warum `string | undefined`?** TypeScript kann nicht wissen, ob diese Komponente wirklich unter einer Route mit `:id` gerendert wird. URL-Parameter sind außerdem **immer Strings**. Für eine Zahl: `Number(id)` und mit `Number.isNaN` prüfen.

**Query-Parameter mit `useSearchParams`:**

```tsx
import { useSearchParams } from 'react-router';
import type { Product, SortOrder } from '../types';

const SORT_VALUES: SortOrder[] = ['none', 'asc', 'desc'];

function isSortOrder(value: string | null): value is SortOrder {     // Type Guard
  return value !== null && (SORT_VALUES as string[]).includes(value);
}

function ProductsPage({ products }: { products: Product[] }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') ?? 'alle';           // string | null -> string
  const sortParam = searchParams.get('sort');
  const sort: SortOrder = isSortOrder(sortParam) ? sortParam : 'none';

  function updateParam(key: string, value: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value === 'alle' || value === 'none') next.delete(key);
      else next.set(key, value);
      return next;
    });
  }

  let visible = products.filter((p) => category === 'alle' || p.category === category);
  if (sort === 'asc') visible = [...visible].sort((a, b) => a.price - b.price);
  if (sort === 'desc') visible = [...visible].sort((a, b) => b.price - a.price);

  return (
    <>
      <select value={category} onChange={(e) => updateParam('category', e.target.value)}>
        <option value="alle">Alle</option>
        <option value="laptops">Laptops</option>
        <option value="smartphones">Smartphones</option>
      </select>
      <select value={sort} onChange={(e) => updateParam('sort', e.target.value)}>
        <option value="none">Unsortiert</option>
        <option value="asc">Preis aufsteigend</option>
        <option value="desc">Preis absteigend</option>
      </select>
      <ProductList products={visible} />
    </>
  );
}
// URL z. B.: /products?category=laptops&sort=asc
```

Der Filter-State aus Einheit 5 wandert damit **in die URL**. Da jeder in die URL beliebige Werte schreiben kann, wird `sort` mit einem **Type Guard** (`value is SortOrder`) geprüft statt blind mit `as` umgewandelt.

**Programmatisch navigieren:**

```tsx
const navigate = useNavigate();

navigate('/cart');                                   // zu einer Seite
navigate(-1);                                        // zurück
navigate('/login', { replace: true });               // ohne Eintrag im Verlauf
navigate('/thanks', { state: { orderId: 1234 } });   // mit Navigation State
```

```tsx
// auf der Zielseite: state ist unknown bzw. any -> selbst typisieren
import { useLocation } from 'react-router';

interface ThanksState {
  orderId: number;
}

function ThanksPage() {
  const location = useLocation();
  const state = location.state as ThanksState | null;   // kann null sein (z. B. nach Reload)

  return <p>Danke! Bestellnummer: {state?.orderId ?? 'unbekannt'}</p>;
}
```

### MiniShop-Meilenstein
- Detailseite `/products/:id` mit Zurück-Button und „In den Warenkorb“
- Filter und Sortierung über Query-Parameter
- Nach „Bestellen“ Weiterleitung zu `/thanks` mit Bestellnummer im Navigation State

### Übungen
1. Füge eine Paginierung über `?page=2` hinzu (API: `?limit=10&skip=10`). Wandle `page` sicher in eine Zahl um.
2. Zeige auf der Detailseite „Ähnliche Produkte“ derselben Kategorie, die per Link erreichbar sind. Prüfe: Wird beim Klick korrekt neu geladen?
3. Lege eine Route `/category/:name` an, die alle Produkte einer Kategorie zeigt.
4. Was passiert bei `/products/abc`? Behandle den Fall sauber.

### Kontrollfragen
- Wann verwendet man URL-Parameter, wann Query-Parameter?
- Warum muss `id` im Dependency Array von `useEffect` stehen?
- Welchen Typ liefert `useParams()`, und warum?
- Was ist ein Type Guard, und warum ist er hier sicherer als `as`?

---

## Einheit 9 – Globaler State: Context und Zustand

### Lernziele
- Das Problem „Prop Drilling“ erkennen
- Die Context API typisiert einsetzen und ihre Grenzen einschätzen
- Mit **Zustand** einen typisierten globalen Store anlegen und nutzen
- Selektoren einsetzen, um unnötiges Neu-Rendern zu vermeiden
- State im `localStorage` persistieren

### Input

**Das Problem: Prop Drilling**

Der Warenkorb liegt in `App`, wird aber im `Header` (Anzahl), auf der `ProductCard` (Hinzufügen), der Detailseite und der `CartPage` gebraucht. Props müssen durch viele Ebenen gereicht werden, auch durch Komponenten, die sie gar nicht brauchen.

```mermaid
flowchart TD
    A["App (cart)"] --> L[Layout]
    L --> H["Header (braucht cart)"]
    A --> P[ProductsPage]
    P --> PL[ProductList]
    PL --> PC["ProductCard (braucht addToCart)"]
    A --> C["CartPage (braucht cart)"]
```

**Lösung 1: Context API (in React eingebaut)**

```tsx
// src/context/CartContext.tsx
import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItem, Product } from '../types';

interface CartContextValue {
  items: CartItem[];
  addItem: (product: Product) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (product: Product) =>
    setItems((prev) => [
      ...prev,
      { id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, qty: 1 },
    ]);

  return <CartContext value={{ items, addItem }}>{children}</CartContext>;
}

// Custom Hook mit Prüfung – liefert garantiert CartContextValue, nie null
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart muss innerhalb von <CartProvider> verwendet werden');
  return ctx;
}
```

```tsx
// Verwendung irgendwo im Baum
const { items, addItem } = useCart();
```

> **Typisierungsmuster:** `createContext<T | null>(null)` und ein Hook, der `null` abfängt. So muss nicht in jeder Komponente auf `null` geprüft werden.

**Grenzen von Context:**
- Alle Konsumenten rendern neu, sobald sich **irgendein** Wert im Context ändert.
- Bei viel Logik viel Boilerplate (Provider, Hook, oft `useReducer`).
- Gut geeignet für **selten wechselnde** Werte: Theme, Sprache, eingeloggter Benutzer.

**Lösung 2: Zustand – kleine, schlanke State-Library**

[Zustand](https://zustand.docs.pmnd.rs/) (deutsch für „Zustand“) ist eine minimalistische Bibliothek für globalen State:
- kein Provider nötig
- sehr wenig Boilerplate, gute TypeScript-Unterstützung
- Komponenten rendern nur neu, wenn sich der **ausgewählte** Teil ändert
- Middleware für Persistenz und DevTools

```bash
npm install zustand
```

**Typisierten Store anlegen:**

```ts
// src/store/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '../types';

interface CartState {
  // --- State ---
  items: CartItem[];

  // --- Actions ---
  addItem: (product: Product) => void;
  removeItem: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  clear: () => void;

  // --- Berechnete Werte ---
  totalPrice: () => number;
  totalCount: () => number;
}

export const useCartStore = create<CartState>()(      // ⚠ doppelte Klammern bei TypeScript!
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === product.id ? { ...i, qty: i.qty + 1 } : i
              ),
            };
          }
          const { id, title, price, thumbnail } = product;
          return { items: [...state.items, { id, title, price, thumbnail, qty: 1 }] };
        }),

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQty: (id, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((i) => i.id !== id)
              : state.items.map((i) => (i.id === id ? { ...i, qty } : i)),
        })),

      clear: () => set({ items: [] }),

      totalPrice: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
      totalCount: () => get().items.reduce((sum, i) => sum + i.qty, 0),
    }),
    { name: 'minishop-cart' }   // Schlüssel im localStorage
  )
);
```

> **Warum `create<CartState>()(…)` mit doppelten Klammern?** Das ist ein Workaround in Zustand, damit TypeScript den Typ korrekt mit Middleware wie `persist` kombinieren kann. Einfach als Muster merken.

**Store in Komponenten verwenden – mit Selektoren:**

```tsx
// CartBadge.tsx – rendert nur neu, wenn sich die Anzahl ändert
import { useCartStore } from '../store/cartStore';

function CartBadge() {
  const count = useCartStore((state) => state.totalCount());   // Typ number wird erkannt
  return <span className="badge">🛒 {count}</span>;
}
```

```tsx
// ProductCard.tsx – holt sich nur die Action
function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  return <button onClick={() => addItem(product)}>In den Warenkorb</button>;
}
```

```tsx
// pages/CartPage.tsx
import { useCartStore } from '../store/cartStore';

function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const total = useCartStore((s) => s.totalPrice());

  if (items.length === 0) return <p>Dein Warenkorb ist leer.</p>;

  return (
    <>
      {items.map((i) => (
        <div key={i.id} className="cart-row">
          <span>{i.title}</span>
          <input
            type="number"
            min={0}
            value={i.qty}
            onChange={(e) => updateQty(i.id, Number(e.target.value))}
          />
          <span>{(i.price * i.qty).toFixed(2)} €</span>
          <button onClick={() => removeItem(i.id)}>✕</button>
        </div>
      ))}
      <p><strong>Summe: {total.toFixed(2)} €</strong></p>
    </>
  );
}

export default CartPage;
```

**Selektoren – warum wichtig?**

```tsx
// ❌ Ganzen Store holen: rendert bei JEDER Änderung neu
const store = useCartStore();

// ✅ Nur das Benötigte auswählen
const items = useCartStore((s) => s.items);
```

Wenn mehrere Werte auf einmal als Objekt geholt werden, wird `useShallow` benötigt, sonst entsteht bei jedem Aufruf ein neues Objekt:

```tsx
import { useShallow } from 'zustand/react/shallow';

const { items, clear } = useCartStore(
  useShallow((s) => ({ items: s.items, clear: s.clear }))
);
```

**Außerhalb von Komponenten zugreifen:**

```ts
useCartStore.getState().clear();          // z. B. nach erfolgreicher Bestellung
```

**Vergleich der Lösungen:**

| | `useState` + Props | Context API | **Zustand** | Redux Toolkit |
|---|---|---|---|---|
| Installation | – | – | klein | größer |
| Boilerplate | gering | mittel | **sehr gering** | mittel–hoch |
| Provider nötig | – | ja | **nein** | ja |
| Re-Render-Kontrolle | – | grob | **fein (Selektoren)** | fein |
| TypeScript-Aufwand | gering | mittel (`null`-Prüfung) | gering (ein Interface) | mittel |
| DevTools | React DevTools | React DevTools | Redux DevTools (Middleware) | Redux DevTools |
| Geeignet für | lokalen State | Theme, Sprache, Auth | **die meisten Apps** | große Teams, komplexe Logik |

> **Faustregel:** State **so lokal wie möglich** halten. Erst wenn mehrere, weit entfernte Komponenten dieselben Daten brauchen, kommt globaler State ins Spiel.
>
> **Server-Daten** (Produkte aus der API) gehören eher in eine Bibliothek wie **TanStack Query** (Einheit 10). Zustand eignet sich für **Client-State** wie Warenkorb, UI-Einstellungen oder Favoriten.

### MiniShop-Meilenstein
Warenkorb vollständig auf Zustand umstellen, alle Props für den Warenkorb entfernen. Der Warenkorb bleibt nach einem Reload erhalten (`persist`).

### Übungen
1. Erstelle einen zweiten Store `useFavoritesStore` mit `ids: number[]`, `toggleFavorite(id: number)` und `isFavorite(id: number): boolean`.
2. Baue einen `useUiStore` mit `theme: 'light' | 'dark'` und `toggleTheme()`, ebenfalls persistent.
3. Implementiere Versandkosten: 4,90 €, ab 50 € gratis (als berechneten Wert im Store).
4. **Reflexion:** Ersetze den Zustand-Warenkorb testweise durch Context. Was ändert sich am Code?

### Kontrollfragen
- Was ist Prop Drilling, und warum ist es ein Problem?
- Warum typisiert man Context mit `T | null` und einem eigenen Hook?
- Warum sollte man bei Zustand Selektoren verwenden?
- Was macht die `persist`-Middleware?

---

## Einheit 10 – Custom Hooks, Best Practices und Ausblick

### Lernziele
- Wiederverwendbare Logik in (generische) Custom Hooks auslagern
- Weitere wichtige Hooks kennen (`useRef`, `useMemo`, `useCallback`)
- Best Practices für Struktur und Code-Qualität anwenden
- Einen Überblick über das React-Ökosystem gewinnen

### Input

**Custom Hooks – eigene Hooks für wiederkehrende Logik:**

Ein Custom Hook ist eine Funktion, deren Name mit **`use`** beginnt und die andere Hooks verwendet. Mit Generics wird er für beliebige Datentypen wiederverwendbar.

```ts
// src/hooks/useFetch.ts
import { useEffect, useState } from 'react';

interface FetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useFetch<T>(url: string): FetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<T>;
      })
      .then(setData)
      .catch((err: unknown) => {
        if (err instanceof Error && err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
```

```tsx
// Verwendung – Komponenten werden deutlich schlanker
function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: product, loading, error } = useFetch<Product>(`https://dummyjson.com/products/${id}`);

  if (loading) return <p>Lade…</p>;
  if (error || !product) return <p>Fehler: {error}</p>;
  return <h1>{product.title}</h1>;     // product ist hier vom Typ Product
}
```

**Generischer `useLocalStorage`-Hook:**

```ts
// src/hooks/useLocalStorage.ts
import { useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored !== null ? (JSON.parse(stored) as T) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;   // as const -> Tupel statt Array
}

// Verwendung wie useState:
const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
```

> **`as const`** sorgt dafür, dass TypeScript den Rückgabewert als Tupel `[T, Setter]` erkennt und nicht als Array `(T | Setter)[]`.

**Weitere nützliche Custom Hooks (Übungsideen):** `useDebounce<T>(value, delay)`, `useWindowSize()`, `useOnlineStatus()`

**Weitere wichtige Hooks im Überblick:**

| Hook | Zweck | TypeScript-Hinweis |
|------|-------|--------------------|
| `useRef` | Wert merken **ohne** Re-Render; Zugriff auf DOM-Elemente | `useRef<HTMLInputElement>(null)` |
| `useMemo` | Aufwendige Berechnung zwischenspeichern | Typ wird erkannt |
| `useCallback` | Funktion zwischenspeichern | Parameter typisieren |
| `useReducer` | komplexe State-Logik mit Actions | Actions als Discriminated Union |
| `useContext` | Context lesen | siehe Einheit 9 |

```tsx
import { useEffect, useRef } from 'react';

function SearchBar() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();      // current kann null sein -> ?.
  }, []);

  return <input ref={inputRef} />;
}
```

**`useReducer` mit Discriminated Union:**

```ts
type CartAction =
  | { type: 'add'; product: Product }
  | { type: 'remove'; id: number }
  | { type: 'clear' };

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add':    /* action.product ist hier bekannt */ return state;
    case 'remove': return state.filter((i) => i.id !== action.id);
    case 'clear':  return [];
  }
}
```

> **Hinweis:** Der React Compiler kann viele `useMemo`/`useCallback`-Optimierungen automatisch übernehmen. Diese Hooks daher erst einsetzen, wenn es ein messbares Performance-Problem gibt.

**Best Practices:**

| Bereich | Empfehlung |
|---------|-----------|
| Komponenten | klein und fokussiert halten; ab ca. 150 Zeilen aufteilen |
| Benennung | Komponenten `PascalCase`, Hooks `useXyz`, Handler `handleXyz`, Callback-Props `onXyz`, Props-Typen `XyzProps` |
| Typen | zentrale Datentypen in `types.ts` bzw. pro Feature; `any` vermeiden; `as` nur, wo nötig |
| State | so lokal wie möglich; nichts speichern, was sich berechnen lässt |
| Effekte | nur für externe Systeme; immer Cleanup bedenken |
| Ordner | nach Features gruppieren, sobald das Projekt wächst (`features/cart/…`) |
| Qualität | `strict: true`, ESLint mit `typescript-eslint` und React-Hooks-Regeln, Prettier |
| Barrierefreiheit | semantisches HTML, `alt`-Texte, `label` für Inputs, Tastaturbedienung |

**Mögliche Ordnerstruktur:**

```
src/
├── components/      # allgemeine UI-Bausteine
├── features/
│   ├── products/    # ProductCard.tsx, ProductList.tsx, useProducts.ts, types.ts …
│   └── cart/        # CartPage.tsx, cartStore.ts …
├── hooks/           # allgemeine Custom Hooks
├── pages/
├── types.ts         # gemeinsame Typen
└── App.tsx
```

**Ausblick – das React-Ökosystem:**

| Thema | Werkzeuge |
|-------|-----------|
| Laufzeit-Validierung von API-Daten | **Zod** (erzeugt Typ *und* Prüfung aus einem Schema) |
| Server-State / Datenabruf | **TanStack Query**, SWR |
| Formulare | React Hook Form + Zod |
| Styling | CSS Modules, Tailwind CSS |
| Tests | Vitest + React Testing Library, Playwright |
| Frameworks | Next.js, React Router (Framework-Modus, mit automatisch generierten Routen-Typen) |
| Mobile | React Native, Expo |

**Kurzer Ausblick auf Zod:**

```ts
import { z } from 'zod';

const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
});

type Product = z.infer<typeof ProductSchema>;     // Typ aus dem Schema ableiten

const product = ProductSchema.parse(await res.json());   // wirft Fehler bei falschen Daten
```

### MiniShop-Meilenstein
`useFetch<T>` einführen und in allen Seiten verwenden. `useDebounce<T>` für die Suche. Code aufräumen und nach Features strukturieren. `npm run build` muss ohne Typfehler durchlaufen.

### Übungen
1. Schreibe `useDebounce<T>(value: T, delay: number): T` und setze es in der Suche ein.
2. Nutze `useLocalStorage` für die zuletzt angesehenen Produkte (`number[]`).
3. Setze beim Öffnen der Suche automatisch den Fokus ins Eingabefeld (`useRef`).
4. **Bonus:** Validiere die API-Antwort der Detailseite mit Zod.

---

## Abschlussprojekt

**Dauer:** 2–3 Einheiten bzw. als Projektarbeit

### Aufgabe
Entwickle in Einzel- oder Partnerarbeit eine eigene React-Anwendung mit TypeScript. Themenvorschläge:

| Projekt | Mögliche API / Datenquelle |
|---------|---------------------------|
| Rezeptbuch mit Favoriten | `dummyjson.com/recipes`, TheMealDB |
| Film- und Seriensuche mit Merkliste | OMDb API, TVmaze |
| Aufgabenplaner (Kanban) | lokal mit Zustand + `persist` |
| Wetter-Dashboard für mehrere Städte | Open-Meteo |
| Quiz-App mit Highscore | Open Trivia DB |

### Mindestanforderungen

- [ ] Projekt mit **TypeScript im Strict Mode**, `npm run build` ohne Fehler
- [ ] **Kein `any`**; zentrale Typen/Interfaces für alle Daten
- [ ] Mindestens **5 eigene Komponenten** mit typisierten Props
- [ ] **Props** inkl. Callback-Props und `children`
- [ ] **useState** für lokalen State
- [ ] **useEffect** zum Laden von Daten, mit Lade- und Fehlerzustand
- [ ] **Routing** mit mindestens 3 Seiten, Layout und 404-Seite
- [ ] Mindestens eine **dynamische Route** mit `useParams`
- [ ] **Globaler State** mit Zustand (inkl. `persist`)
- [ ] Mindestens ein **Formular** mit Validierung
- [ ] Mindestens ein **Custom Hook**, idealerweise generisch
- [ ] Saubere Ordnerstruktur, keine ESLint-Fehler

### Bewertungsraster

| Kriterium | Gewichtung |
|-----------|-----------|
| Funktionalität (Anforderungen erfüllt, keine Fehler) | 30 % |
| Code-Qualität (Struktur, Benennung, keine Duplikate) | 20 % |
| Korrekte Anwendung der React-Konzepte (State, Effekte, Immutability) | 20 % |
| Typisierung (aussagekräftige Typen, kein `any`, sparsames `as`) | 10 % |
| Benutzerfreundlichkeit und Gestaltung | 10 % |
| Präsentation (5 Min. Demo + Erklärung einer Codestelle) | 10 % |

---

## Spickzettel

```tsx
// Typen
interface Product { id: number; title: string; price: number; }
type Status = 'idle' | 'loading' | 'error';

// Komponente mit typisierten Props
import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
  onSelect?: (id: number) => void;
}
function Card({ title, children, onSelect }: CardProps) { … }

// State
const [count, setCount] = useState(0);
const [items, setItems] = useState<Product[]>([]);
const [user, setUser] = useState<User | null>(null);
setItems((prev) => [...prev, item]);
setUser((prev) => (prev ? { ...prev, name: 'Neu' } : prev));

// Events
(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)
(e: FormEvent<HTMLFormElement>) => e.preventDefault()

// Effekt
useEffect(() => {
  /* Effekt */
  return () => { /* Cleanup */ };
}, [deps]);

// Ref
const inputRef = useRef<HTMLInputElement>(null);
inputRef.current?.focus();

// Bedingungen & Listen
{cond ? <A /> : <B />}
{cond && <A />}
{list.map((x) => <Item key={x.id} item={x} />)}

// Routing
<Route path="products/:id" element={<Detail />} />
<Link to="/products/1">…</Link>
const { id } = useParams<{ id: string }>();     // string | undefined
const [params, setParams] = useSearchParams();
const navigate = useNavigate();

// Context
const Ctx = createContext<Value | null>(null);

// Zustand
interface CounterState { count: number; inc: () => void; }
const useStore = create<CounterState>()((set) => ({
  count: 0,
  inc: () => set((s) => ({ count: s.count + 1 })),
}));
const count = useStore((s) => s.count);
```

---

## Ressourcen

- **Offizielle Dokumentation:** [react.dev](https://react.dev), besonders „Learn“, „Using TypeScript“ und „You Might Not Need an Effect“
- **TypeScript:** [typescriptlang.org/docs](https://www.typescriptlang.org/docs/)
- **React TypeScript Cheatsheet:** [react-typescript-cheatsheet.netlify.app](https://react-typescript-cheatsheet.netlify.app)
- **React Router:** [reactrouter.com](https://reactrouter.com)
- **Zustand:** [zustand.docs.pmnd.rs](https://zustand.docs.pmnd.rs), Kapitel „TypeScript Guide“
- **Vite:** [vite.dev](https://vite.dev)
- **Zod:** [zod.dev](https://zod.dev)
- **Test-API:** [dummyjson.com](https://dummyjson.com)
- **TanStack Query:** [tanstack.com/query](https://tanstack.com/query)