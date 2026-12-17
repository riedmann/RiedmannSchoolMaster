# Sprint – React Hooks: useState und useEffect – Lernunterlagen

> **Inhalt:** Input und Theorie zu `useState`, `useEffect` und API-Aufrufen mit `useEffect`
> **Nicht Teil dieses Sprints:** Array-Funktionen wie `map()`, `filter()`, `forEach()` und Listen im State (folgen später)
> **Siehe auch:** `Hooks_1_Themenuebersicht.md` (Kompetenzen) · `Hooks_3_Aufgaben.md` (Aufgaben)
> **Bilder:** im Ordner `hooks_bilder/` neben dieser Datei
> **Version:** React 19, TypeScript
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** auf **Englisch**, Code **explizit typisiert**. Texte, die im Browser angezeigt werden, dürfen deutsch sein.

---

## Inhaltsverzeichnis

1. [Warum State?](#1-warum-state)
2. [useState](#2-usestate)
3. [useEffect](#3-useeffect)
4. [API-Aufruf über useEffect](#4-api-aufruf-über-useeffect)
5. [Häufige Fehler](#5-häufige-fehler)
6. [Spickzettel](#6-spickzettel)

---

## 1. Warum State?

Eine React-Komponente ist eine **Funktion**. Bei jeder Aktualisierung (**Rendern**) wird sie **erneut ausgeführt**, und alle normalen Variablen beginnen von vorne.

```tsx
function Counter(): JSX.Element {
  let count: number = 0;                                    // bei jedem Rendern wieder 0
  return <button onClick={(): void => { count++; }}>{count}</button>;   // Anzeige bleibt 0
}
```

Zwei Dinge fehlen:
1. Ein Wert, der zwischen den Renderdurchläufen **erhalten bleibt**.
2. Ein Weg, React zu sagen: **„Bitte neu rendern, es hat sich etwas geändert.“**

Genau das liefert `useState`.

> **Merke:** **State** ist das „Gedächtnis“ einer Komponente. Ändert sich State, zeichnet React die Komponente neu.

---

## 2. useState

### 2.1 Syntax und Typisierung

```tsx
import { useState } from 'react';

const [count, setCount] = useState<number>(0);
//     ▲        ▲                    ▲     ▲
//     │        │                    │     └─ Startwert (nur beim ersten Rendern verwendet)
//     │        │                    └─────── Typ des State
//     │        └──────────────────────────── Setter: ändert den Wert und löst Re-Render aus
//     └───────────────────────────────────── aktueller Wert
```

`useState` gibt ein **Tupel** mit zwei Elementen zurück, die per Array-Destructuring benannt werden. Konvention: `[value, setValue]`.

**Die Typen im Detail:**

```ts
import type { Dispatch, SetStateAction } from 'react';

const [count, setCount]: [number, Dispatch<SetStateAction<number>>] = useState<number>(0);
// SetStateAction<number> = number | ((prev: number) => number)
```

**Wann der Typparameter `<T>` besonders wichtig ist:**

| Startwert | Ohne `<T>` erkannter Typ | Richtig |
|-----------|--------------------------|---------|
| `0` | `number` ✅ | `useState<number>(0)` |
| `''` | `string` ✅ | `useState<string>('')` |
| `null` | `null` ❌ (kann nie etwas anderes werden) | `useState<User \| null>(null)` |
| `'all'` | `string` (zu weit) | `useState<'all' \| 'open' \| 'done'>('all')` |

### 2.2 Erstes Beispiel: Zähler

```tsx
// Counter.tsx
import { useState } from 'react';
import type { JSX } from 'react';

export function Counter(): JSX.Element {
  const [count, setCount] = useState<number>(0);

  function increment(): void {
    setCount((prev: number): number => prev + 1);   // Updater-Funktion: sicher bei mehreren Updates
  }

  function decrement(): void {
    setCount((prev: number): number => Math.max(0, prev - 1));
  }

  function reset(): void {
    setCount(0);                                     // direkter Wert
  }

  return (
    <div>
      <p>Anzahl: {count}</p>
      <button onClick={decrement} disabled={count === 0}>−</button>
      <button onClick={increment}>+</button>
      <button onClick={reset}>Zurücksetzen</button>
    </div>
  );
}
```

**Beispiel – Text und Wahrheitswert:**

```tsx
// Greeting.tsx
import { useState } from 'react';
import type { ChangeEvent, JSX } from 'react';

export function Greeting(): JSX.Element {
  const [name, setName] = useState<string>('');
  const [isFormal, setIsFormal] = useState<boolean>(false);

  function handleNameChange(e: ChangeEvent<HTMLInputElement>): void {
    setName(e.target.value);
  }

  function toggleFormal(): void {
    setIsFormal((prev: boolean): boolean => !prev);
  }

  // abgeleiteter Wert – kein eigener State nötig
  const greeting: string = isFormal ? `Guten Tag, ${name}` : `Hallo ${name}!`;

  return (
    <div>
      <input value={name} onChange={handleNameChange} placeholder="Dein Name" />
      <label>
        <input type="checkbox" checked={isFormal} onChange={toggleFormal} />
        Förmlich
      </label>
      {name.length > 0 && <p>{greeting}</p>}
    </div>
  );
}
```

> `greeting` ist **kein** State, sondern wird bei jedem Rendern aus `name` und `isFormal` berechnet (Kapitel 2.6).

### 2.3 Was beim Setzen passiert: der Render-Zyklus

![Render-Zyklus](hooks_bilder/render_zyklus.png)

1. Ein **Ereignis** tritt ein (Klick, Eingabe, API-Antwort, Timer).
2. Der Event-Handler ruft den **Setter** auf. React merkt sich den neuen Wert.
3. React führt die Komponente **erneut** aus. `count` hat jetzt den neuen Wert.
4. React vergleicht das neue JSX mit dem alten und aktualisiert **nur die geänderten Teile** im DOM.
5. Danach laufen die **Effekte**, deren Abhängigkeiten sich geändert haben (Kapitel 3).

### 2.4 State ist ein Schnappschuss → Updater-Funktion

Innerhalb eines Renderdurchlaufs ist `count` ein **fester Wert**. Der neue Wert gilt erst im **nächsten** Rendern.

```tsx
function handleClick(): void {
  setCount(count + 1);     // 0 + 1
  setCount(count + 1);     // 0 + 1
  console.log(count);      // gibt 0 aus, nicht 1 oder 2!
}
// Nach dem Klick zeigt die Komponente 1 an.
```

Hängt der neue Wert vom alten ab, verwendet man die **Updater-Funktion**. React reicht ihr jeweils den **aktuellsten** Wert weiter:

```tsx
setCount((prev: number): number => prev + 1);   // 0 → 1
setCount((prev: number): number => prev + 1);   // 1 → 2
setCount((prev: number): number => prev + 1);   // 2 → 3
```

> **Faustregel:** Hängt der neue Wert vom alten ab → **Updater-Funktion** `(prev) => …`. Das gilt besonders in Timern und asynchronem Code.

### 2.5 Objekte im State

React erkennt Änderungen durch **Vergleich der Referenz** (`Object.is(old, new)`). Wird ein Objekt direkt verändert, bleibt die Referenz gleich und React rendert **nicht** neu.

```tsx
interface Profile {
  name: string;
  age: number;
}

const [profile, setProfile] = useState<Profile>({ name: 'Anna', age: 28 });

// ❌ Mutation: gleiche Referenz → kein Re-Render
profile.age = 29;
setProfile(profile);

// ✅ neues Objekt mit Spread
setProfile((prev: Profile): Profile => ({ ...prev, age: prev.age + 1 }));
```

**Vollständiges Beispiel – Formular mit Objekt-State:**

```tsx
// ProfileForm.tsx
import { useState } from 'react';
import type { ChangeEvent, JSX } from 'react';

interface Profile {
  firstName: string;
  lastName: string;
  age: number;
}

const initialProfile: Profile = { firstName: 'Anna', lastName: 'Huber', age: 28 };

export function ProfileForm(): JSX.Element {
  const [profile, setProfile] = useState<Profile>(initialProfile);

  function handleFirstName(e: ChangeEvent<HTMLInputElement>): void {
    // ✅ neues Objekt erzeugen, restliche Felder per Spread übernehmen
    setProfile((prev: Profile): Profile => ({ ...prev, firstName: e.target.value }));
  }

  function handleLastName(e: ChangeEvent<HTMLInputElement>): void {
    setProfile((prev: Profile): Profile => ({ ...prev, lastName: e.target.value }));
  }

  function handleAge(e: ChangeEvent<HTMLInputElement>): void {
    const age: number = Number(e.target.value);   // Input liefert immer string
    setProfile((prev: Profile): Profile => ({ ...prev, age }));
  }

  function birthday(): void {
    setProfile((prev: Profile): Profile => ({ ...prev, age: prev.age + 1 }));
  }

  return (
    <div>
      <input value={profile.firstName} onChange={handleFirstName} />
      <input value={profile.lastName} onChange={handleLastName} />
      <input type="number" value={profile.age} onChange={handleAge} />
      <button onClick={birthday}>Geburtstag 🎂</button>
      <p>
        {profile.firstName} {profile.lastName}, {profile.age} Jahre
      </p>
    </div>
  );
}
```

> **Merke:** Mit `{ ...prev, field: newValue }` wird ein **neues** Objekt erzeugt. Alle anderen Felder werden übernommen, nur `field` wird überschrieben.

### 2.6 Abgeleitete Werte statt zusätzlichem State

Was sich aus vorhandenem State **berechnen** lässt, gehört **nicht** in eigenen State, sonst können die Werte auseinanderlaufen.

```tsx
const [profile, setProfile] = useState<Profile>(initialProfile);

// ❌ zweiter State, muss bei jeder Änderung manuell nachgezogen werden
const [fullName, setFullName] = useState<string>('');

// ✅ bei jedem Rendern berechnen
const fullName: string = `${profile.firstName} ${profile.lastName}`;
const isAdult: boolean = profile.age >= 18;
```

### 2.7 Regeln für Hooks

1. Hooks nur auf **oberster Ebene** der Komponente aufrufen, **nicht** in `if`, Schleifen oder verschachtelten Funktionen. React erkennt Hooks an ihrer **Reihenfolge**.
2. Hooks nur in **React-Komponenten** oder **Custom Hooks** (`useXyz`) aufrufen.

```tsx
// ❌
if (isLoggedIn) {
  const [name, setName] = useState<string>('');
}

// ✅
const [name, setName] = useState<string>('');
```

**Lazy Initializer:** Ist der Startwert aufwendig (z. B. aus `localStorage`), übergibt man eine **Funktion**. Sie läuft nur beim ersten Rendern:

```tsx
const [highscore, setHighscore] = useState<number>((): number => {
  const saved: string | null = localStorage.getItem('highscore');
  return saved !== null ? Number(saved) : 0;
});
```

---

## 3. useEffect

### 3.1 Was sind Seiteneffekte?

Eine Komponente soll beim Rendern **nur JSX berechnen**. Alles, was mit der „Außenwelt“ interagiert, ist ein **Seiteneffekt**:

- Daten von einer **API** laden
- **Timer** starten (`setInterval`, `setTimeout`)
- **Event-Listener** an `window` oder `document` hängen
- `document.title` setzen, `localStorage` schreiben

Solcher Code gehört in `useEffect`. React führt ihn **nach** dem Rendern aus, wenn das DOM bereits aktualisiert ist.

### 3.2 Syntax und Typisierung

```tsx
import { useEffect } from 'react';

useEffect(
  (): void | (() => void) => {       // 1. Effekt-Funktion
    // Effekt ausführen …
    return (): void => {              // 2. optionale Cleanup-Funktion
      // … aufräumen
    };
  },
  [dependency1, dependency2]         // 3. Dependency Array (zweiter Parameter)
);
```

| Teil | Typ | Bedeutung |
|------|-----|-----------|
| Effekt-Funktion | `() => void \| (() => void)` | Code, der nach dem Rendern läuft |
| Cleanup-Funktion | `() => void` | räumt auf, bevor der Effekt erneut läuft oder die Komponente verschwindet |
| Dependency Array | `readonly unknown[]` (optional) | steuert, **wann** der Effekt läuft |

> ⚠ Die Effekt-Funktion darf **kein Promise** zurückgeben, also **nicht `async`** sein (Kapitel 4).

### 3.3 Das Dependency Array: der zweite Parameter

| Dependency Array | Effekt läuft … | Typischer Einsatz |
|------------------|----------------|-------------------|
| **keins** | nach **jedem** Rendern | selten sinnvoll |
| **`[]`** | **einmal** nach dem ersten Rendern (Mount) | Daten einmal laden, globale Listener |
| **`[a]`** | nach dem ersten Rendern **und** wenn sich `a` ändert | neu laden bei neuer ID oder neuem Suchbegriff |
| **`[a, b]`** | nach dem ersten Rendern **und** wenn sich `a` **oder** `b` ändert | mehrere Parameter, z. B. Kategorie und Seite |

React vergleicht nach jedem Rendern jeden Eintrag mit dem vorherigen Wert (`Object.is`). Hat sich **mindestens einer** geändert, läuft der Effekt erneut.

**Beispiel – alle Varianten in einer Komponente:**

```tsx
// DependencyDemo.tsx
import { useEffect, useState } from 'react';
import type { ChangeEvent, JSX } from 'react';

export function DependencyDemo(): JSX.Element {
  const [count, setCount] = useState<number>(0);
  const [name, setName] = useState<string>('');

  // Variante 1: KEIN Array -> nach JEDEM Rendern
  useEffect((): void => {
    console.log('① läuft nach jedem Rendern');
  });

  // Variante 2: LEERES Array -> nur einmal nach dem ersten Rendern (Mount)
  useEffect((): void => {
    console.log('② läuft nur beim Mount');
  }, []);

  // Variante 3: MIT Abhängigkeit -> beim Mount + wenn sich count ändert
  useEffect((): void => {
    console.log(`③ count hat sich geändert: ${count}`);
  }, [count]);

  // Variante 3b: MEHRERE Abhängigkeiten -> wenn sich count ODER name ändert
  useEffect((): void => {
    console.log(`④ count oder name geändert: ${count} / ${name}`);
  }, [count, name]);

  return (
    <div>
      <button onClick={(): void => setCount((c: number): number => c + 1)}>count: {count}</button>
      <input
        value={name}
        onChange={(e: ChangeEvent<HTMLInputElement>): void => setName(e.target.value)}
      />
    </div>
  );
}
```

**Konsolenausgabe** (ohne `StrictMode`, überprüft):

| Aktion | Ausgabe |
|--------|---------|
| Erstes Rendern | `① …`, `② …`, `③ count…`, `④ …` |
| Button klicken (`count` ändert sich) | `①`, `③`, `④` |
| Buchstabe tippen (`name` ändert sich) | `①`, `④` |

**Was gehört ins Dependency Array?** Alle Werte aus der Komponente, die **im Effekt verwendet** werden und sich **ändern können**: Props, State, daraus berechnete Werte, Funktionen aus der Komponente. **Nicht** nötig: Konstanten außerhalb der Komponente, Setter von `useState` (sind stabil), Importe.

> Die ESLint-Regel `react-hooks/exhaustive-deps` (im Vite-Template aktiv) warnt bei fehlenden Abhängigkeiten. Die Warnung sollte man ernst nehmen.

> ⚠ **Objekte als Abhängigkeit:** Ein Objekt, das bei jedem Rendern neu erzeugt wird (`const options = { limit: 10 }`), ist jedes Mal „anders“. Der Effekt läuft dann bei **jedem** Rendern. Besser primitive Werte (`limit`) als Abhängigkeit verwenden.

### 3.4 Die Cleanup-Funktion

Gibt die Effekt-Funktion eine Funktion zurück, ruft React diese auf:
1. **bevor** der Effekt erneut läuft, weil sich eine Abhängigkeit geändert hat,
2. wenn die Komponente **entfernt** wird (Unmount).

![Lebenszyklus eines Effekts mit Cleanup](hooks_bilder/effekt_lebenszyklus.png)

**Reihenfolge bei `[userId]`** (überprüft):

```
Mount (userId = 1)       →  start 1
userId ändert sich auf 2  →  stop 1   →  start 2
Komponente verschwindet  →  stop 2
```

| Effekt | Passender Cleanup |
|--------|-------------------|
| `setInterval` / `setTimeout` | `clearInterval` / `clearTimeout` |
| `addEventListener` | `removeEventListener` mit **derselben** Funktion |
| `fetch` | `controller.abort()` |

**Beispiel – Stoppuhr mit Timer:**

```tsx
// Stopwatch.tsx
import { useEffect, useState } from 'react';
import type { JSX } from 'react';

export function Stopwatch(): JSX.Element {
  const [seconds, setSeconds] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);

  useEffect((): void | (() => void) => {
    if (!running) return;   // nichts tun, keine Cleanup-Funktion nötig

    const id: ReturnType<typeof setInterval> = setInterval((): void => {
      setSeconds((s: number): number => s + 1);   // Updater: kein "veralteter" Wert
    }, 1000);

    // Cleanup: läuft, wenn running sich ändert ODER die Komponente verschwindet
    return (): void => {
      clearInterval(id);
    };
  }, [running]);

  return (
    <div>
      <p>{seconds} s</p>
      <button onClick={(): void => setRunning((r: boolean): boolean => !r)}>
        {running ? 'Pause' : 'Start'}
      </button>
      <button onClick={(): void => setSeconds(0)}>Reset</button>
    </div>
  );
}
```

**Beispiel – Event-Listener:**

```tsx
// WindowSizeInfo.tsx
import { useEffect, useState } from 'react';
import type { JSX } from 'react';

interface WindowSize {
  width: number;
  height: number;
}

function readSize(): WindowSize {
  return { width: window.innerWidth, height: window.innerHeight };
}

export function WindowSizeInfo(): JSX.Element {
  const [size, setSize] = useState<WindowSize>(readSize);   // Lazy Initializer

  useEffect((): (() => void) => {
    function handleResize(): void {
      setSize(readSize());
    }

    window.addEventListener('resize', handleResize);
    return (): void => window.removeEventListener('resize', handleResize);   // dieselbe Funktion!
  }, []);

  return (
    <p>
      Fenster: {size.width} × {size.height} px
    </p>
  );
}
```

### 3.5 Warum läuft mein Effekt zweimal?

Im Entwicklungsmodus mit `<StrictMode>` (Standard im Vite-Template) simuliert React beim ersten Rendern **Mount → Unmount → Mount**. Ein Effekt mit Cleanup erzeugt deshalb diese Ausgabe (überprüft):

```
start 7  →  stop 7  →  start 7
```

So fallen **fehlende Cleanups** sofort auf. Im Produktions-Build passiert das **nicht**.

### 3.6 Wann man keinen Effekt braucht

| Situation | ❌ mit Effekt | ✅ besser |
|-----------|--------------|-----------|
| Wert aus State berechnen | Effekt setzt einen zweiten State | direkt beim Rendern berechnen |
| Reaktion auf einen Klick | Effekt beobachtet ein Flag | Code in den **Event-Handler** |
| Formular abschicken | Effekt reagiert auf `submitted` | `fetch` direkt im `onSubmit`-Handler |

> **Merksatz:** Effekte sind für die **Synchronisation mit externen Systemen** da (API, Timer, Browser), nicht für Logik, die auch ohne „Außenwelt“ auskommt.

---

## 4. API-Aufruf über useEffect

### 4.1 Drei Zustände

Ein API-Aufruf hat immer **drei Zustände**, die im State abgebildet werden:

![Zustände eines API-Aufrufs](hooks_bilder/api_zustaende.png)

Ändert sich später eine Abhängigkeit (z. B. eine neue `id`), beginnt der Ablauf wieder bei `loading`.

### 4.2 Typen für die API-Antworten

`response.json()` liefert `any`. Damit TypeScript hilft, beschreibt man die erwartete Antwort mit einem Interface:

```ts
// apiTypes.ts
export interface Quote {
  id: number;
  quote: string;
  author: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
}
```

### 4.3 Grundmuster: ein Zitat laden

Die Komponente lädt beim Erscheinen ein zufälliges Zitat. Mit dem Button wird ein neues geladen.

```tsx
// QuoteOfTheDay.tsx
import { useEffect, useState } from 'react';
import type { JSX } from 'react';
import type { Quote } from './apiTypes';

export function QuoteOfTheDay(): JSX.Element {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState<number>(0);   // dient nur als "Auslöser"

  useEffect((): (() => void) => {
    const controller: AbortController = new AbortController();
    setLoading(true);
    setError(null);

    // async-Funktion INNERHALB des Effekts
    async function loadQuote(): Promise<void> {
      try {
        const response: Response = await fetch('https://dummyjson.com/quotes/random', {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`HTTP-Fehler ${response.status}`);
        }
        const data: Quote = (await response.json()) as Quote;
        setQuote(data);
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadQuote();

    return (): void => controller.abort();   // Cleanup: Anfrage abbrechen
  }, [reloadCount]);   // beim Mount UND bei jedem Klick auf "Neues Zitat"

  return (
    <div>
      {loading && <p>Lade Zitat…</p>}
      {error !== null && <p style={{ color: 'red' }}>Fehler: {error}</p>}
      {!loading && error === null && quote !== null && (
        <blockquote>
          „{quote.quote}“ – <em>{quote.author}</em>
        </blockquote>
      )}
      <button onClick={(): void => setReloadCount((c: number): number => c + 1)} disabled={loading}>
        Neues Zitat
      </button>
    </div>
  );
}
```

**Die Schritte im Detail:**

| Nr. | Schritt | Warum? |
|-----|---------|--------|
| 1 | States für Daten, `loading`, `error` | UI muss Laden, Erfolg und Fehler unterscheiden |
| 2 | `useEffect` | Datenladen ist ein Seiteneffekt, nicht Teil des Renderns |
| 3 | `async`-Funktion **im** Effekt | die Effekt-Funktion selbst darf kein Promise zurückgeben |
| 4 | `response.ok` prüfen | `fetch` wirft bei 404/500 **keinen** Fehler, nur bei Netzwerkproblemen |
| 5 | Antwort typisieren | `response.json()` liefert `any` |
| 6 | `catch (err: unknown)` mit `instanceof Error` | in TypeScript ist `err` vom Typ `unknown` |
| 7 | `AbortController` + Cleanup | Anfrage abbrechen, wenn sie nicht mehr gebraucht wird |
| 8 | `void loadQuote();` | zeigt bewusst, dass das Promise nicht abgewartet wird |
| 9 | Dependency Array `[reloadCount]` | lädt beim Mount **und** jedes Mal, wenn der Button `reloadCount` erhöht. Ohne Button würde `[]` genügen |
| 10 | Bedingtes Rendern | passende Anzeige pro Zustand |

> ⚠ `(await response.json()) as Quote` ist eine **Behauptung**, keine Prüfung. Liefert die API ein anderes Format, merkt TypeScript das zur Laufzeit nicht.

### 4.4 useEffect-Parameter: neu laden, wenn sich die ID ändert (`[id]`)

Das Dependency Array ist der **Schalter**, der bestimmt, **wann** Daten geladen werden:

| Dependency Array | Verhalten | Beispiel |
|------------------|-----------|----------|
| `[]` | einmal beim Erscheinen laden | Profil des eingeloggten Users, Einstellungen |
| `[productId]` | neu laden, wenn sich die ID ändert | Detailansicht, Blättern ◀ ▶ |
| `[city]` | neu laden bei neuer Eingabe | Wetter für eine Stadt |
| `[city, unit]` | neu laden, wenn sich Stadt **oder** Einheit ändert | Wetter in °C / °F |
| **keins** | ❌ lädt nach **jedem** Rendern; da `setData` ein Rendern auslöst → **Endlosschleife** | – |

```tsx
// ProductDetail.tsx
import { useEffect, useState } from 'react';
import type { JSX } from 'react';
import type { Product } from './apiTypes';

interface ProductDetailProps {
  productId: number;
}

export function ProductDetail({ productId }: ProductDetailProps): JSX.Element {
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect((): (() => void) => {
    const controller: AbortController = new AbortController();
    setProduct(null);   // alten Inhalt sofort entfernen
    setError(null);

    fetch(`https://dummyjson.com/products/${productId}`, { signal: controller.signal })
      .then((res: Response): Promise<Product> => {
        if (!res.ok) throw new Error(`Produkt ${productId} nicht gefunden`);
        return res.json() as Promise<Product>;
      })
      .then((data: Product): void => setProduct(data))
      .catch((err: unknown): void => {
        if (err instanceof Error && err.name !== 'AbortError') setError(err.message);
      });

    return (): void => controller.abort();   // alte Anfrage abbrechen, wenn productId wechselt
  }, [productId]);   // 🔑 neu laden, sobald sich productId ändert

  if (error !== null) return <p>{error}</p>;
  if (product === null) return <p>Lade Produkt {productId}…</p>;

  return (
    <article>
      <h2>{product.title}</h2>
      <img src={product.thumbnail} alt={product.title} width={150} />
      <p>{product.description}</p>
      <p>
        <strong>{product.price.toFixed(2)} €</strong> · ⭐ {product.rating}
      </p>
    </article>
  );
}

// Elternkomponente: wechselt die ID per Button
export function ProductBrowser(): JSX.Element {
  const [id, setId] = useState<number>(1);

  return (
    <div>
      <button onClick={(): void => setId((prev: number): number => Math.max(1, prev - 1))}>◀</button>
      <span> Produkt {id} </span>
      <button onClick={(): void => setId((prev: number): number => prev + 1)}>▶</button>
      <ProductDetail productId={id} />
    </div>
  );
}
```

**Race Condition:** Wechselt der Benutzer schnell von Produkt 1 zu Produkt 2, könnte die langsamere Antwort für Produkt 1 **nach** der für Produkt 2 ankommen und die richtigen Daten überschreiben. Der **Cleanup** bricht deshalb die alte Anfrage ab. Ablauf beim Wechsel von 1 auf 2 (überprüft):

```
fetch /products/1   →   ABORT /products/1   →   fetch /products/2   →   zeigt Produkt 2
```

> **Typischer Fehler:** `productId` fehlt im Dependency Array (`[]` statt `[productId]`). Dann bleibt beim Wechsel das alte Produkt stehen.

### 4.5 Ausblick: Ladezustand als ein State

Statt drei einzelner States kann man alle Zustände in **einem** Typ beschreiben (*Discriminated Union*). Unmögliche Kombinationen (gleichzeitig „lädt“ und „Fehler“) sind damit ausgeschlossen:

```ts
type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; quote: Quote };

const [state, setState] = useState<LoadState>({ status: 'loading' });

// im Effekt:
setState({ status: 'success', quote: data });

// beim Rendern:
if (state.status === 'loading') return <p>Lade …</p>;
if (state.status === 'error') return <p>Fehler: {state.message}</p>;
return <blockquote>{state.quote.quote}</blockquote>;   // TypeScript weiß: hier gibt es quote
```

---

## 5. Häufige Fehler

| ❌ Fehler | Folge | ✅ Lösung |
|----------|-------|----------|
| Normale Variable statt State | Anzeige ändert sich nicht | `useState` |
| `useState(null)` ohne Typ | Typ `null`, nichts anderes zuweisbar | `useState<User \| null>(null)` |
| Objekt direkt verändern (`obj.x = …`) | kein Re-Render | neues Objekt mit Spread `{ ...prev, x: … }` |
| `setCount(count + 1)` mehrfach hintereinander | nur +1 | `setCount((prev) => prev + 1)` |
| Neuen Wert direkt nach dem Setter lesen | alter Wert (Schnappschuss) | Wert in Variable berechnen oder im nächsten Rendern verwenden |
| Hook in `if` oder Schleife | Fehlermeldung, falsche Zuordnung | Hooks immer oben in der Komponente |
| State im Effekt setzen **ohne** Dependency Array | **Endlosschleife** | passendes Dependency Array |
| Verwendeter Wert fehlt im Dependency Array | veraltete Werte, kein Neuladen | alle verwendeten Props/States eintragen |
| `useEffect(async () => …)` | TypeScript-Fehler | `async`-Funktion **im** Effekt |
| Kein Cleanup bei Timer oder Listener | Timer läuft weiter, Listener doppelt (Memory Leak) | `return (): void => clearInterval(id)` usw. |
| `res.ok` nicht geprüft | Fehlerseite wird als Daten behandelt | `if (!res.ok) throw new Error(…)` |
| Kein `AbortController` bei `[id]` | alte Antwort überschreibt neue | `controller.abort()` im Cleanup |
| Effekt für berechnete Werte | unnötiges zweites Rendern | direkt beim Rendern berechnen |

---

## 6. Spickzettel

```tsx
// ---------- useState ----------
const [count, setCount] = useState<number>(0);
const [isOpen, setIsOpen] = useState<boolean>(false);
const [user, setUser] = useState<User | null>(null);

setCount((prev: number): number => prev + 1);                                          // Updater
setIsOpen((prev: boolean): boolean => !prev);                                          // umschalten
setUser((prev: User | null): User | null => (prev ? { ...prev, name: 'Neu' } : prev)); // Objekt

// ---------- useEffect ----------
useEffect((): void => { /* nach jedem Rendern */ });
useEffect((): void => { /* einmal beim Mount */ }, []);
useEffect((): void => { /* wenn a sich ändert */ }, [a]);
useEffect((): (() => void) => {
  const id: ReturnType<typeof setInterval> = setInterval(tick, 1000);
  return (): void => clearInterval(id);                                                // Cleanup
}, []);

// ---------- API-Aufruf ----------
useEffect((): (() => void) => {
  const controller: AbortController = new AbortController();
  async function load(): Promise<void> {
    try {
      const res: Response = await fetch(`${API}/products/${id}`, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setData((await res.json()) as Product);
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  void load();
  return (): void => controller.abort();
}, [id]);
```

---

## Hilfreiche Links

- React – State: [react.dev/learn/state-a-components-memory](https://react.dev/learn/state-a-components-memory)
- React – State als Schnappschuss: [react.dev/learn/state-as-a-snapshot](https://react.dev/learn/state-as-a-snapshot)
- React – useEffect: [react.dev/reference/react/useEffect](https://react.dev/reference/react/useEffect)
- React – You Might Not Need an Effect: [react.dev/learn/you-might-not-need-an-effect](https://react.dev/learn/you-might-not-need-an-effect)
- Test-API: [dummyjson.com](https://dummyjson.com)
