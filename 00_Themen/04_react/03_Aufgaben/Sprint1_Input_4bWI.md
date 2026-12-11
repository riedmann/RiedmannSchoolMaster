# React & TypeScript – Schulungsunterlagen

> **Themen:** Array-Funktionen `map()`, `filter()`, `forEach()` · `useState` · `useEffect` · API-Aufrufe mit `useEffect` und das Dependency Array
> **Begleitend zu:** *React & TypeScript – Beispielsammlung* (vollständige, typgeprüfte Codebeispiele; Verweise im Text als 📎 **A1**, **B4** usw.)
> **Voraussetzungen:** JavaScript-Grundlagen (Variablen, Funktionen, Arrow Functions, Objekte, Arrays, Spread-Operator), erste Schritte mit TypeScript-Typen
> **Konvention:** Alle Codebeispiele sind **explizit typisiert**, auch dort, wo TypeScript den Typ selbst erkennen könnte.

---

## Inhaltsverzeichnis

1. [Warum zuerst Array-Funktionen?](#1-warum-zuerst-array-funktionen)
2. [Array-Funktionen in TypeScript](#2-array-funktionen-in-typescript)
   - 2.1 Callback-Funktionen verstehen
   - 2.2 `map()`
   - 2.3 `filter()`
   - 2.4 `forEach()`
   - 2.5 Vergleich und Verkettung
   - 2.6 Häufige Fehler
3. [useState](#3-usestate)
4. [useEffect](#4-useeffect)
5. [API-Aufrufe mit useEffect](#5-api-aufrufe-mit-useeffect)
6. [Zusammenfassung / Spickzettel](#6-zusammenfassung--spickzettel)
7. [Kontrollfragen mit Lösungen](#7-kontrollfragen-mit-lösungen)

---

## 1. Warum zuerst Array-Funktionen?

In React begegnen uns `map()` und `filter()` ständig:

| Aufgabe in React | Array-Funktion |
|------------------|----------------|
| Eine Liste von Daten als JSX anzeigen | `map()` |
| Ein Element in einem State-Array ändern | `map()` |
| Ein Element aus einem State-Array entfernen | `filter()` |
| Suchen und Filtern für die Anzeige | `filter()` |
| API-Daten in ein anderes Format umwandeln | `map()` |

Wer diese Funktionen sicher beherrscht, versteht React-Code deutlich leichter. Deshalb behandeln diese Unterlagen sie zuerst.

---

## 2. Array-Funktionen in TypeScript

### 2.1 Callback-Funktionen verstehen

`map()`, `filter()` und `forEach()` bekommen eine **Funktion als Parameter**, die sogenannte **Callback-Funktion**. Das Array ruft diese Funktion **für jedes Element einmal** auf.

```ts
const numbers: number[] = [1, 2, 3];

numbers.forEach((value: number, index: number, array: number[]): void => {
  console.log(value, index, array);
});
// 1 0 [1, 2, 3]
// 2 1 [1, 2, 3]
// 3 2 [1, 2, 3]
```

Jede Callback-Funktion erhält bis zu **drei Parameter**:

| Parameter | Bedeutung | Wird gebraucht … |
|-----------|-----------|------------------|
| `value` | das aktuelle Element | fast immer |
| `index` | die Position (0, 1, 2 …) | manchmal (Nummerierung, Duplikate) |
| `array` | das gesamte Array | selten |

Nicht benötigte Parameter lässt man einfach weg.

**Was TypeScript über die Funktionen weiß** (vereinfachte Signaturen aus der Standardbibliothek, `T` = Elementtyp des Arrays):

```ts
interface Array<T> {
  map<U>(callback: (value: T, index: number, array: T[]) => U): U[];
  filter(predicate: (value: T, index: number, array: T[]) => unknown): T[];
  filter<S extends T>(predicate: (value: T, index: number, array: T[]) => value is S): S[];
  forEach(callback: (value: T, index: number, array: T[]) => void): void;
}
```

Daraus lässt sich das Verhalten direkt ablesen:

- **`map`** hat einen zweiten Typparameter `U`: Das Ergebnis kann einen **anderen Typ** haben (`number[]` → `string[]`).
- **`filter`** liefert wieder `T[]`, also **denselben Typ**. Mit einem Type Guard (`value is S`) wird der Typ enger.
- **`forEach`** liefert `void`, also **nichts**.

---

### 2.2 `map()` – jedes Element umwandeln

> **Kernaussage:** `map()` erzeugt ein **neues Array gleicher Länge**, in dem jedes Element durch den **Rückgabewert** der Callback-Funktion ersetzt wird.

```
[ 1,   2,   3 ]
  ↓    ↓    ↓     map((n: number): number => n * 10)
[ 10,  20,  30 ]
```

**Typische Einsatzzwecke:**

```ts
interface User {
  id: number;
  firstName: string;
  lastName: string;
}

const users: User[] = [
  { id: 1, firstName: 'Anna', lastName: 'Huber' },
  { id: 2, firstName: 'Ben', lastName: 'Gruber' },
];

// Eigenschaft herausziehen
const ids: number[] = users.map((u: User): number => u.id);                       // [1, 2]

// In anderen Typ umwandeln
const fullNames: string[] = users.map((u: User): string => `${u.firstName} ${u.lastName}`);

// Objekt "verändern" ohne das Original zu verändern
const renamed: User[] = users.map((u: User): User =>
  u.id === 2 ? { ...u, firstName: 'Benjamin' } : u
);
```

**Eigenschaften:**

| Eigenschaft | `map()` |
|-------------|---------|
| Rückgabe | neues Array |
| Länge des Ergebnisses | **immer gleich** wie das Original |
| Elementtyp des Ergebnisses | beliebig (`U`) |
| Original verändert? | nein |
| Callback muss … | einen Wert zurückgeben |

**In React:** `map()` wandelt Daten in JSX-Elemente um. Jedes Element braucht dabei einen eindeutigen `key`:

```tsx
<ul>
  {users.map((u: User): JSX.Element => (
    <li key={u.id}>{u.firstName}</li>
  ))}
</ul>
```

📎 Beispiele: **A1**, **B4**, **D1**

---

### 2.3 `filter()` – Elemente auswählen

> **Kernaussage:** `filter()` erzeugt ein **neues Array** mit allen Elementen, für die die Callback-Funktion **`true`** zurückgibt.

```
[ 5,  12,  8,  20 ]
  ✗   ✓    ✗   ✓      filter((n: number): boolean => n > 10)
[ 12, 20 ]
```

Die Callback-Funktion heißt hier **Prädikat**: Sie beantwortet für jedes Element die Frage „Soll es drinbleiben?“.

```ts
interface Product {
  id: number;
  title: string;
  price: number;
  stock: number;
}

const products: Product[] = [
  { id: 1, title: 'Kopfhörer', price: 79.9, stock: 12 },
  { id: 2, title: 'Maus', price: 25.5, stock: 0 },
  { id: 3, title: 'Tastatur', price: 49.0, stock: 30 },
];

// Bedingung
const available: Product[] = products.filter((p: Product): boolean => p.stock > 0);

// Mehrere Bedingungen kombinieren
const cheapAndAvailable: Product[] = products.filter(
  (p: Product): boolean => p.price < 50 && p.stock > 0
);

// Element entfernen (= alle anderen behalten)
const withoutMouse: Product[] = products.filter((p: Product): boolean => p.id !== 2);
```

**Eigenschaften:**

| Eigenschaft | `filter()` |
|-------------|-----------|
| Rückgabe | neues Array |
| Länge des Ergebnisses | **gleich oder kleiner** (auch `0` möglich) |
| Elementtyp des Ergebnisses | gleich wie Original (außer bei Type Guard) |
| Original verändert? | nein |
| Callback muss … | `true`/`false` zurückgeben |

**Type Guard – Typen beim Filtern verengen:**

```ts
const values: (string | null)[] = ['a', null, 'b'];

// ohne Type Guard: Ergebnis ist weiterhin (string | null)[]
const a: (string | null)[] = values.filter((v: string | null): boolean => v !== null);

// mit Type Guard: Ergebnis ist string[]
const b: string[] = values.filter((v: string | null): v is string => v !== null);
```

**In React:** Elemente aus dem State entfernen und Listen für die Anzeige filtern.

📎 Beispiele: **A2**, **B4**

---

### 2.4 `forEach()` – für jedes Element etwas tun

> **Kernaussage:** `forEach()` ruft die Callback-Funktion für jedes Element auf und **gibt nichts zurück** (`void`). Es ist für **Seiteneffekte** gedacht.

**Seiteneffekte** sind Dinge, die außerhalb der Funktion etwas bewirken: in die Konsole schreiben, eine externe Variable verändern, Daten in eine `Map` eintragen, eine Datei schreiben, eine Nachricht senden.

```ts
interface CartItem {
  title: string;
  price: number;
  qty: number;
}

const cart: CartItem[] = [
  { title: 'Kabel', price: 9.9, qty: 3 },
  { title: 'Tasche', price: 19.0, qty: 2 },
];

// Ausgabe
cart.forEach((item: CartItem): void => {
  console.log(`${item.qty}× ${item.title}`);
});

// Externe Variable aufaddieren
let total: number = 0;
cart.forEach((item: CartItem): void => {
  total += item.price * item.qty;
});
```

**Eigenschaften:**

| Eigenschaft | `forEach()` |
|-------------|------------|
| Rückgabe | `undefined` (`void`) |
| Verkettbar? | **nein** (am Ende einer Kette möglich) |
| Abbrechen mit `break`? | **nein** |
| Original verändert? | nicht durch `forEach` selbst, aber der Callback *kann* es |
| Callback muss … | nichts zurückgeben |

**`forEach()` oder `for…of`?** Beide durchlaufen alle Elemente. `for…of` erlaubt zusätzlich `break`, `continue` und funktioniert korrekt mit `await`:

```ts
for (const item of cart) {
  if (item.qty === 0) continue;
  if (item.price > 100) break;
  console.log(item.title);
}
```

**In React:** `forEach()` wird **nicht** zum Rendern verwendet, weil es kein Array von JSX-Elementen zurückgibt. Es kommt in Hilfsfunktionen, Event-Handlern oder Effekten vor.

📎 Beispiele: **A3**, **A4**

---

### 2.5 Vergleich und Verkettung

| | `map()` | `filter()` | `forEach()` |
|---|---|---|---|
| **Frage** | „Wie sieht jedes Element umgewandelt aus?“ | „Welche Elemente behalte ich?“ | „Was tue ich mit jedem Element?“ |
| **Rückgabe** | neues Array | neues Array | `void` |
| **Länge** | gleich | gleich oder kleiner | – |
| **Typ** | kann sich ändern (`T[]` → `U[]`) | bleibt gleich (`T[]`) | – |
| **Callback liefert** | neuen Wert | `boolean` | nichts |
| **Verkettbar** | ✅ | ✅ | ❌ (nur als letzter Schritt) |
| **Original verändert** | ❌ | ❌ | ❌ (außer der Callback tut es) |
| **In React für** | Rendern, State ändern | State entfernen, Anzeige filtern | Seiteneffekte |

**Verkettung:** Weil `map()` und `filter()` wieder ein Array liefern, kann man sie hintereinanderschreiben. Lies die Kette **von oben nach unten** als Arbeitsschritte:

```ts
const lines: string[] = products
  .filter((p: Product): boolean => p.stock > 0)        // 1. nur verfügbare
  .filter((p: Product): boolean => p.price < 100)      // 2. nur günstige
  .map((p: Product): string => `${p.title}: ${p.price.toFixed(2)} €`);   // 3. als Text

lines.forEach((line: string): void => console.log(line));                // 4. ausgeben
```

> **Tipp zur Reihenfolge:** Erst `filter()`, dann `map()`. So wird nur umgewandelt, was am Ende wirklich gebraucht wird.

**Verwandte Funktionen** (zum Weiterlernen): `find()` (erstes passendes Element), `some()` / `every()` (gibt es eins / passen alle?), `reduce()` (auf einen Wert zusammenfassen, z. B. Summe), `sort()` (verändert das Original! → vorher kopieren: `[...arr].sort(...)`).

📎 Beispiel: **A4**

---

### 2.6 Häufige Fehler

**1. Fehlendes `return` bei geschweiften Klammern**

```ts
// ❌ liefert [undefined, undefined, undefined]
const doubled = [1, 2, 3].map((n: number) => { n * 2; });

// ✅ return ausschreiben …
const doubled1: number[] = [1, 2, 3].map((n: number): number => { return n * 2; });
// ✅ … oder Kurzform ohne geschweifte Klammern
const doubled2: number[] = [1, 2, 3].map((n: number): number => n * 2);
```

> Mit explizitem Rückgabetyp (`: number`) meldet TypeScript den Fehler sofort.

**2. Objekt-Rückgabe in der Kurzform ohne Klammern**

```ts
// ❌ { } wird als Funktionskörper gelesen, nicht als Objekt
const opts = users.map((u: User) => { value: u.id });

// ✅ Objekt in runde Klammern setzen
const opts2: { value: number }[] = users.map((u: User): { value: number } => ({ value: u.id }));
```

**3. `forEach()` für Umwandlungen verwenden**

```ts
// ❌ result ist undefined
const result: void = products.forEach((p: Product): string => p.title);

// ✅ map()
const titles: string[] = products.map((p: Product): string => p.title);
```

**4. Original im Callback verändern**

```ts
// ❌ verändert die Objekte im Original-Array (gefährlich im React-State)
products.map((p: Product): Product => { p.price = p.price * 0.9; return p; });

// ✅ neue Objekte erzeugen
const discounted: Product[] = products.map((p: Product): Product => ({ ...p, price: p.price * 0.9 }));
```

**5. `async` in `forEach()`**

```ts
// ❌ forEach wartet NICHT auf die Promises
ids.forEach(async (id: number): Promise<void> => { await save(id); });
console.log('fertig');   // erscheint, bevor gespeichert wurde

// ✅ for…of mit await (nacheinander) oder Promise.all mit map (parallel)
for (const id of ids) { await save(id); }
await Promise.all(ids.map((id: number): Promise<void> => save(id)));
```

---

## 3. useState

### 3.1 Das Problem: Komponenten „vergessen“

Eine React-Komponente ist eine Funktion. Bei jeder Aktualisierung (**Rendern**) wird sie **erneut ausgeführt**, und alle normalen Variablen beginnen von vorne.

```tsx
function Counter(): JSX.Element {
  let count: number = 0;                                   // bei jedem Rendern wieder 0
  return <button onClick={(): void => { count++; }}>{count}</button>;   // Anzeige bleibt 0
}
```

Zwei Dinge fehlen:
1. Ein Wert, der zwischen den Renderdurchläufen **erhalten bleibt**.
2. Ein Weg, React zu sagen: **„Bitte neu rendern, es hat sich etwas geändert.“**

Genau das liefert `useState`.

### 3.2 Syntax und Typisierung

```tsx
import { useState } from 'react';

const [count, setCount] = useState<number>(0);
//     ▲        ▲                    ▲     ▲
//     │        │                    │     └─ Startwert (nur beim ersten Rendern verwendet)
//     │        │                    └─────── Typ des State
//     │        └──────────────────────────── Setter-Funktion: ändert den Wert und löst Re-Render aus
//     └───────────────────────────────────── aktueller Wert
```

`useState` gibt ein **Tupel** mit genau zwei Elementen zurück, die per Array-Destructuring benannt werden. Konvention: `[wert, setWert]`.

**Die Typen im Detail:**

```ts
import type { Dispatch, SetStateAction } from 'react';

const [count, setCount]: [number, Dispatch<SetStateAction<number>>] = useState<number>(0);

// SetStateAction<number> = number | ((prev: number) => number)
// Der Setter akzeptiert also einen Wert ODER eine Funktion.
```

**Wann der Typparameter `<T>` besonders wichtig ist:**

| Startwert | Ohne `<T>` erkannter Typ | Richtig |
|-----------|--------------------------|---------|
| `0` | `number` ✅ | `useState<number>(0)` |
| `''` | `string` ✅ | `useState<string>('')` |
| `[]` | `never[]` ❌ (nichts kann hinzugefügt werden) | `useState<Todo[]>([])` |
| `null` | `null` ❌ (kann nie etwas anderes werden) | `useState<User \| null>(null)` |
| `'all'` | `string` (zu weit) | `useState<'all' \| 'open' \| 'done'>('all')` |

### 3.3 Was beim Setzen passiert

```mermaid
sequenceDiagram
    participant U as Benutzer
    participant C as Komponente
    participant R as React
    U->>C: Klick
    C->>R: setCount(1)
    R->>R: neuen Wert merken, Re-Render planen
    R->>C: Komponente erneut ausführen
    C->>R: neues JSX (count = 1)
    R->>R: Unterschiede ermitteln, DOM aktualisieren
```

**Wichtig:** Der neue Wert steht erst im **nächsten** Renderdurchlauf zur Verfügung.

```tsx
function handleClick(): void {
  setCount(count + 1);
  console.log(count);   // zeigt noch den ALTEN Wert
}
```

### 3.4 State ist ein Schnappschuss → Updater-Funktion

Innerhalb eines Renderdurchlaufs ist `count` ein **fester Wert** (ein Schnappschuss). Mehrere Aufrufe hintereinander sehen alle denselben alten Wert:

```tsx
// ❌ Ergebnis: +1
setCount(count + 1);   // 0 + 1
setCount(count + 1);   // 0 + 1
setCount(count + 1);   // 0 + 1

// ✅ Ergebnis: +3 – React reicht den jeweils aktuellsten Wert weiter
setCount((prev: number): number => prev + 1);   // 0 → 1
setCount((prev: number): number => prev + 1);   // 1 → 2
setCount((prev: number): number => prev + 1);   // 2 → 3
```

> **Faustregel:** Hängt der neue Wert vom alten ab → **Updater-Funktion** `(prev) => …` verwenden. Das gilt besonders in Timern und asynchronem Code.

### 3.5 Objekte und Arrays: unveränderlich aktualisieren

React erkennt Änderungen durch **Vergleich der Referenz** (`Object.is(alt, neu)`). Wird ein Objekt oder Array direkt verändert, bleibt die Referenz gleich, und React rendert **nicht** neu.

```tsx
interface Profile { name: string; age: number; }
const [profile, setProfile] = useState<Profile>({ name: 'Anna', age: 28 });

// ❌ Mutation: gleiche Referenz -> kein Re-Render
profile.age = 29;
setProfile(profile);

// ✅ neues Objekt
setProfile((prev: Profile): Profile => ({ ...prev, age: prev.age + 1 }));
```

**Arrays – hier kommen die Array-Funktionen ins Spiel:**

| Ziel | ❌ verändert Original | ✅ neues Array |
|------|----------------------|----------------|
| Hinzufügen | `push()`, `unshift()` | `[...prev, neu]` / `[neu, ...prev]` |
| Entfernen | `splice()`, `pop()` | **`filter()`** |
| Ändern | `arr[i] = x` | **`map()`** |
| Sortieren | `sort()` | `[...prev].sort()` |

```tsx
const [todos, setTodos] = useState<Todo[]>([]);

setTodos((prev: Todo[]): Todo[] => [...prev, newTodo]);                                   // hinzufügen
setTodos((prev: Todo[]): Todo[] => prev.filter((t: Todo): boolean => t.id !== id));      // entfernen
setTodos((prev: Todo[]): Todo[] =>
  prev.map((t: Todo): Todo => (t.id === id ? { ...t, done: !t.done } : t))               // ändern
);
```

### 3.6 Abgeleitete Werte statt zusätzlichem State

Was sich aus vorhandenem State **berechnen** lässt, gehört **nicht** in eigenen State, sonst können die Werte auseinanderlaufen.

```tsx
// ❌ doppelter State, muss manuell synchron gehalten werden
const [openCount, setOpenCount] = useState<number>(0);

// ✅ bei jedem Rendern berechnen
const openCount: number = todos.filter((t: Todo): boolean => !t.done).length;
```

### 3.7 Lazy Initializer

Ist der Startwert aufwendig zu berechnen (z. B. aus `localStorage`), übergibt man eine **Funktion**. Sie wird nur beim ersten Rendern ausgeführt:

```tsx
const [todos, setTodos] = useState<Todo[]>((): Todo[] => {
  const saved: string | null = localStorage.getItem('todos');
  return saved !== null ? (JSON.parse(saved) as Todo[]) : [];
});
```

### 3.8 Regeln für Hooks

1. Hooks nur auf **oberster Ebene** der Komponente aufrufen, **nicht** in `if`, Schleifen oder verschachtelten Funktionen. React erkennt die Hooks an ihrer **Reihenfolge**.
2. Hooks nur in **React-Komponenten** oder **Custom Hooks** (`useXyz`) aufrufen.

```tsx
// ❌
if (isLoggedIn) {
  const [name, setName] = useState<string>('');
}

// ✅
const [name, setName] = useState<string>('');
if (isLoggedIn) { /* name verwenden */ }
```

📎 Beispiele: **B1** Zähler · **B2** Eingabe und Schalter · **B3** Objekt · **B4** Todo-Liste mit `map()`/`filter()`

---

## 4. useEffect

### 4.1 Was sind Seiteneffekte?

Eine Komponente soll beim Rendern **nur JSX berechnen**. Alles, was darüber hinausgeht und mit der „Außenwelt“ interagiert, ist ein **Seiteneffekt**:

- Daten von einer API laden
- Timer starten (`setInterval`, `setTimeout`)
- Event-Listener an `window` oder `document` hängen
- `document.title` setzen, `localStorage` schreiben
- WebSocket-Verbindungen öffnen

Solcher Code gehört in `useEffect`. React führt ihn **nach** dem Rendern aus, wenn das DOM bereits aktualisiert ist.

### 4.2 Syntax und Typisierung

```tsx
import { useEffect } from 'react';

useEffect(
  (): void | (() => void) => {       // 1. Effekt-Funktion
    // Effekt ausführen …

    return (): void => {              // 2. optionale Cleanup-Funktion
      // … aufräumen
    };
  },
  [abhaengigkeit1, abhaengigkeit2]   // 3. Dependency Array
);
```

| Teil | Typ | Bedeutung |
|------|-----|-----------|
| Effekt-Funktion | `() => void \| (() => void)` | Code, der nach dem Rendern läuft |
| Cleanup-Funktion | `() => void` | räumt auf, bevor der Effekt erneut läuft oder die Komponente verschwindet |
| Dependency Array | `readonly unknown[]` (optional) | steuert, **wann** der Effekt läuft |

> ⚠ Die Effekt-Funktion darf **kein Promise** zurückgeben, also **nicht `async`** sein. Asynchroner Code kommt in eine eigene `async`-Funktion **innerhalb** des Effekts (siehe Kapitel 5).

### 4.3 Das Dependency Array: der zweite Parameter

Das Dependency Array entscheidet, **wann** React den Effekt ausführt. Es gibt drei Varianten:

#### Variante 1: kein Array → nach **jedem** Rendern

```tsx
useEffect((): void => {
  console.log('Komponente wurde gerendert');
});
```

Selten sinnvoll. Wird darin State gesetzt, entsteht leicht eine **Endlosschleife** (State ändern → Rendern → Effekt → State ändern → …).

#### Variante 2: leeres Array `[]` → nur **einmal** nach dem ersten Rendern

```tsx
useEffect((): void => {
  console.log('Komponente ist erschienen (Mount)');
}, []);
```

Typisch für: einmaliges Laden von Daten, globale Event-Listener, Verbindungen aufbauen.

#### Variante 3: Array mit Werten `[a, b]` → beim ersten Rendern **und** wenn sich `a` oder `b` ändert

```tsx
useEffect((): void => {
  document.title = `${count} Klicks`;
}, [count]);
```

React vergleicht nach jedem Rendern jeden Eintrag mit dem vorherigen Wert (`Object.is`). Hat sich **mindestens einer** geändert, läuft der Effekt erneut.

**Übersicht:**

| Dependency Array | Erstes Rendern | Späteres Rendern | Typischer Einsatz |
|------------------|:--------------:|:----------------:|-------------------|
| *keins* | ✅ | ✅ immer | (selten) Debugging |
| `[]` | ✅ | ❌ nie | Daten einmal laden, Listener registrieren |
| `[a]` | ✅ | ✅ nur wenn `a` sich ändert | Daten neu laden, wenn ID/Suchbegriff wechselt |
| `[a, b]` | ✅ | ✅ wenn `a` **oder** `b` sich ändert | mehrere Parameter (z. B. Kategorie + Seite) |

**Was gehört ins Dependency Array?**
Alle Werte aus der Komponente, die **im Effekt verwendet** werden und sich **ändern können**: Props, State, daraus berechnete Werte, Funktionen aus der Komponente.

```tsx
function ProductDetail({ productId }: { productId: number }): JSX.Element {
  useEffect((): void => {
    console.log(`Lade Produkt ${productId}`);
  }, [productId]);   // ✅ productId wird verwendet -> gehört hinein
  …
}
```

Nicht hinein gehören: Konstanten außerhalb der Komponente, Setter-Funktionen von `useState` (sind garantiert stabil), Importe.

> Die ESLint-Regel `react-hooks/exhaustive-deps` (im Vite-Template aktiv) warnt bei fehlenden Abhängigkeiten. Die Warnung sollte man ernst nehmen und nicht ausschalten.

**Vorsicht bei Objekten und Arrays als Abhängigkeit:**

```tsx
// ❌ options ist bei jedem Rendern ein NEUES Objekt -> Effekt läuft jedes Mal
const options: { limit: number } = { limit: 10 };
useEffect((): void => { /* … */ }, [options]);

// ✅ primitive Werte als Abhängigkeit verwenden
const limit: number = 10;
useEffect((): void => { /* … */ }, [limit]);
```

### 4.4 Die Cleanup-Funktion

Gibt die Effekt-Funktion eine Funktion zurück, ruft React diese auf:
1. **bevor** der Effekt erneut läuft (weil sich eine Abhängigkeit geändert hat),
2. wenn die Komponente **entfernt** wird (Unmount).

```tsx
useEffect((): (() => void) => {
  const id: ReturnType<typeof setInterval> = setInterval((): void => {
    setSeconds((s: number): number => s + 1);
  }, 1000);

  return (): void => clearInterval(id);   // Timer stoppen
}, []);
```

**Zeitlicher Ablauf bei `[userId]`:**

```
Mount (userId = 1)      →  Effekt(1)
userId ändert sich → 2  →  Cleanup(1)  →  Effekt(2)
userId ändert sich → 3  →  Cleanup(2)  →  Effekt(3)
Unmount                 →  Cleanup(3)
```

| Effekt | Passender Cleanup |
|--------|-------------------|
| `setInterval` / `setTimeout` | `clearInterval` / `clearTimeout` |
| `addEventListener` | `removeEventListener` (mit **derselben** Funktion) |
| `fetch` | `controller.abort()` |
| WebSocket öffnen | `socket.close()` |

### 4.5 Warum läuft mein Effekt zweimal?

Im Entwicklungsmodus mit `<StrictMode>` (Standard in Vite) simuliert React beim ersten Rendern **Mount → Unmount → Mount**. Effekte laufen dadurch doppelt. So fallen **fehlende Cleanups** sofort auf. Im Produktions-Build passiert das nicht.

> Wenn ein Effekt durch das doppelte Ausführen Probleme macht (z. B. doppelte Listener), fehlt fast immer ein Cleanup.

### 4.6 Wann man **keinen** Effekt braucht

| Situation | ❌ mit Effekt | ✅ besser |
|-----------|--------------|-----------|
| Wert aus State berechnen | Effekt setzt zweiten State | direkt im Rendern berechnen |
| Reaktion auf Klick | Effekt beobachtet Flag | Code in den Event-Handler |
| Daten bei Props-Änderung zurücksetzen | Effekt setzt State zurück | `key`-Prop am Kind ändern |

> **Merksatz:** Effekte sind für die **Synchronisation mit externen Systemen** da, nicht für Logik, die auch ohne „Außenwelt“ auskommt.

📎 Beispiele: **C1** Dokumenttitel · **C2** alle Varianten des Dependency Arrays · **C3** Timer · **C4** Event-Listener

---

## 5. API-Aufrufe mit useEffect

### 5.1 Das Grundmuster

Ein API-Aufruf hat immer **drei Zustände**, die im State abgebildet werden:

| Zustand | State |
|---------|-------|
| Lädt | `loading = true` |
| Erfolgreich | `data = …`, `loading = false` |
| Fehler | `error = '…'`, `loading = false` |

```tsx
import { useEffect, useState } from 'react';
import type { JSX } from 'react';

interface Product { id: number; title: string; price: number; }
interface ProductsResponse { products: Product[]; total: number; }

function ProductList(): JSX.Element {
  // 1. State für Daten, Ladezustand und Fehler
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 2. Effekt lädt die Daten
  useEffect((): (() => void) => {
    const controller: AbortController = new AbortController();

    // 3. async-Funktion INNERHALB des Effekts
    async function load(): Promise<void> {
      try {
        const res: Response = await fetch('https://dummyjson.com/products', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);                  // 4. HTTP-Fehler prüfen
        const data: ProductsResponse = (await res.json()) as ProductsResponse;
        setProducts(data.products);                                           // 5. Daten speichern
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'AbortError') setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    void load();
    return (): void => controller.abort();   // 6. Cleanup
  }, []);                                     // 7. Dependency Array: einmal laden

  // 8. Je nach Zustand rendern
  if (loading) return <p>Lade…</p>;
  if (error !== null) return <p>Fehler: {error}</p>;
  return <ul>{products.map((p: Product): JSX.Element => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

**Die Schritte im Detail:**

| Nr. | Schritt | Warum? |
|-----|---------|--------|
| 1 | Drei States anlegen | UI muss Laden, Erfolg und Fehler unterscheiden |
| 2 | `useEffect` | Datenladen ist ein Seiteneffekt, nicht Teil des Renderns |
| 3 | `async`-Funktion **im** Effekt | Effekt-Funktion selbst darf kein Promise zurückgeben |
| 4 | `res.ok` prüfen | `fetch` wirft bei 404/500 **keinen** Fehler, nur bei Netzwerkproblemen |
| 5 | Ergebnis typisieren und speichern | `res.json()` liefert `any` → Typ festlegen |
| 6 | `AbortController` + Cleanup | Anfrage abbrechen, wenn sie nicht mehr gebraucht wird |
| 7 | Dependency Array | bestimmt, **wann** (neu) geladen wird |
| 8 | Bedingtes Rendern | passende Anzeige pro Zustand |

### 5.2 Das Dependency Array bei API-Aufrufen

Das Dependency Array ist der **Schalter**, der bestimmt, wann Daten geladen werden:

| Dependency Array | Verhalten | Beispiel |
|------------------|-----------|----------|
| `[]` | einmal beim Erscheinen laden | Produktliste, Kategorien, Benutzerprofil |
| `[id]` | neu laden, wenn sich die ID ändert | Detailseite, Benutzerwechsel im Dropdown |
| `[query]` | neu laden bei neuem Suchbegriff | Live-Suche |
| `[category, page]` | neu laden bei Filter- **oder** Seitenwechsel | gefilterte, paginierte Listen |
| *keins* | ❌ lädt nach **jedem** Rendern → Endlosschleife, weil `setData` ein Rendern auslöst | – |

**Beispiel – Parameter aus Props:**

```tsx
function ProductDetail({ productId }: { productId: number }): JSX.Element {
  const [product, setProduct] = useState<Product | null>(null);

  useEffect((): (() => void) => {
    const controller: AbortController = new AbortController();

    fetch(`https://dummyjson.com/products/${productId}`, { signal: controller.signal })
      .then((res: Response): Promise<Product> => res.json() as Promise<Product>)
      .then((data: Product): void => setProduct(data))
      .catch((err: unknown): void => {
        if (err instanceof Error && err.name !== 'AbortError') console.error(err);
      });

    return (): void => controller.abort();
  }, [productId]);   // 🔑 jede neue productId löst einen neuen Aufruf aus

  return <h2>{product?.title ?? 'Lade…'}</h2>;
}
```

**Was passiert, wenn `productId` im Array fehlt?** Der Effekt läuft nur beim ersten Rendern. Wechselt der Benutzer zu einem anderen Produkt, bleibt das alte angezeigt. Das ist ein typischer Fehler.

### 5.3 Race Conditions und `AbortController`

**Problem:** Der Benutzer wechselt schnell von Produkt 1 zu Produkt 2. Die Anfrage für Produkt 1 ist langsamer und kommt **nach** Produkt 2 an. Ohne Schutz überschreibt sie die richtigen Daten.

```
Klick Produkt 1  ──── Anfrage 1 ──────────────────────────▶ Antwort 1 (spät!) ❌ überschreibt
Klick Produkt 2       ──── Anfrage 2 ──────▶ Antwort 2 ✅
```

**Lösung:** Im Cleanup die alte Anfrage abbrechen.

```tsx
useEffect((): (() => void) => {
  const controller: AbortController = new AbortController();
  fetch(url, { signal: controller.signal })   // Signal übergeben
    .then(/* … */)
    .catch((err: unknown): void => {
      if (err instanceof Error && err.name === 'AbortError') return;   // Abbruch ist kein echter Fehler
      /* echte Fehler behandeln */
    });
  return (): void => controller.abort();      // beim Wechsel: alte Anfrage abbrechen
}, [url]);
```

### 5.4 Suche mit Verzögerung (Debounce)

Bei `[query]` würde **jeder Tastendruck** eine Anfrage auslösen. Mit einem Timer im Effekt und dem Cleanup wartet man, bis der Benutzer kurz aufhört zu tippen:

```tsx
useEffect((): (() => void) => {
  const timer: ReturnType<typeof setTimeout> = setTimeout((): void => {
    /* fetch mit query */
  }, 400);
  return (): void => clearTimeout(timer);   // neuer Tastendruck -> alter Timer verworfen
}, [query]);
```

📎 Vollständig in Beispiel **D3**.

### 5.5 Typsicherheit bei API-Daten

```ts
const data: ProductsResponse = (await res.json()) as ProductsResponse;
```

Diese Zeile ist eine **Behauptung**, keine Prüfung. `res.json()` liefert `any`. TypeScript vertraut uns, prüft aber zur Laufzeit nichts. Liefert die API ein anderes Format, entstehen Fehler erst später im Code.

- **Für den Kurs:** Interfaces sorgfältig nach der echten API-Antwort schreiben (im Browser unter „Netzwerk“ ansehen).
- **Für die Praxis:** Laufzeit-Validierung mit einer Bibliothek wie **Zod**.

### 5.6 Ladezustand als Discriminated Union

Statt drei einzelner States kann man alle Zustände in **einem** Typ beschreiben:

```ts
type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; products: Product[] };

const [state, setState] = useState<LoadState>({ status: 'loading' });
```

**Vorteile:**
- Unmögliche Kombinationen (gleichzeitig „lädt“ und „Fehler“) sind ausgeschlossen.
- TypeScript weiß in jedem `switch`-Zweig, welche Felder existieren (`state.message` nur bei `'error'`).

📎 Beispiele: **D1** einmal laden · **D2** neu laden bei ID-Wechsel · **D3** Suche mit Debounce · **D4** Discriminated Union · **D5** `useFetch<T>`

### 5.7 Checkliste für API-Aufrufe

- [ ] State für Daten, Laden und Fehler (oder Discriminated Union)
- [ ] `async`-Funktion **innerhalb** des Effekts
- [ ] `res.ok` geprüft
- [ ] Antwort mit Interface typisiert
- [ ] `catch (err: unknown)` mit `instanceof Error`
- [ ] `AbortController` und Cleanup
- [ ] Alle verwendeten Parameter im Dependency Array
- [ ] Lade- und Fehlerzustand im UI angezeigt

---

## 6. Zusammenfassung / Spickzettel

```tsx
// ---------- Array-Funktionen ----------
const titles: string[]    = products.map((p: Product): string => p.title);          // umwandeln
const cheap: Product[]    = products.filter((p: Product): boolean => p.price < 50); // auswählen
products.forEach((p: Product): void => console.log(p.title));                       // Aktion

// ---------- useState ----------
const [count, setCount] = useState<number>(0);
const [items, setItems] = useState<Item[]>([]);
const [user, setUser]   = useState<User | null>(null);

setCount((prev: number): number => prev + 1);                                  // Updater
setItems((prev: Item[]): Item[] => [...prev, newItem]);                        // hinzufügen
setItems((prev: Item[]): Item[] => prev.filter((i: Item): boolean => i.id !== id));     // entfernen
setItems((prev: Item[]): Item[] => prev.map((i: Item): Item => (i.id === id ? { ...i, done: true } : i))); // ändern

// ---------- useEffect ----------
useEffect((): void => { /* nach jedem Rendern */ });
useEffect((): void => { /* einmal beim Mount */ }, []);
useEffect((): void => { /* wenn a sich ändert */ }, [a]);
useEffect((): (() => void) => {
  const id: ReturnType<typeof setInterval> = setInterval(tick, 1000);
  return (): void => clearInterval(id);                                        // Cleanup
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

## 7. Kontrollfragen mit Lösungen

### Array-Funktionen

**1. Was ist der Unterschied zwischen `map()` und `forEach()`?**
<details><summary>Lösung</summary>

`map()` gibt ein **neues Array** mit den Rückgabewerten der Callback-Funktion zurück und lässt sich verketten. `forEach()` gibt **nichts** (`undefined`) zurück und dient nur für Seiteneffekte. Zum Umwandeln von Daten und zum Rendern in React nimmt man `map()`.
</details>

**2. Ein Array hat 10 Elemente. Wie lang ist das Ergebnis von `map()`, wie lang das von `filter()`?**
<details><summary>Lösung</summary>

`map()`: immer **10**. `filter()`: **0 bis 10**, je nachdem, wie viele Elemente die Bedingung erfüllen.
</details>

**3. Warum liefert `[1, 2, 3].map((n) => { n * 2 })` das Ergebnis `[undefined, undefined, undefined]`?**
<details><summary>Lösung</summary>

Bei geschweiften Klammern ist der Pfeilfunktionskörper ein **Block**, und es fehlt das `return`. Richtig: `(n) => n * 2` oder `(n) => { return n * 2; }`. Ein expliziter Rückgabetyp (`: number`) lässt TypeScript den Fehler sofort melden.
</details>

**4. Wie entfernt man in TypeScript alle `null`-Werte aus einem `(string | null)[]` so, dass das Ergebnis den Typ `string[]` hat?**
<details><summary>Lösung</summary>

Mit einem Type Guard als Prädikat: `arr.filter((v: string | null): v is string => v !== null)`.
</details>

**5. Warum sollte man `async`-Funktionen nicht mit `forEach()` verwenden?**
<details><summary>Lösung</summary>

`forEach()` wartet nicht auf zurückgegebene Promises. Der Code danach läuft weiter, bevor die asynchronen Operationen fertig sind. Besser: `for…of` mit `await` oder `Promise.all(arr.map(...))`.
</details>

### useState

**6. Warum ändert sich die Anzeige nicht, wenn man eine normale `let`-Variable in einem Klick-Handler erhöht?**
<details><summary>Lösung</summary>

Erstens löst das Ändern einer normalen Variable **kein Re-Render** aus. Zweitens wird die Variable beim nächsten Rendern ohnehin wieder auf den Startwert gesetzt, weil die Komponentenfunktion neu ausgeführt wird.
</details>

**7. Warum muss man bei `useState([])` den Typ angeben?**
<details><summary>Lösung</summary>

Ohne Typ leitet TypeScript `never[]` ab, ein Array, in das nichts eingefügt werden darf. Mit `useState<Todo[]>([])` ist klar, welche Elemente erlaubt sind.
</details>

**8. `setCount(count + 1)` wird dreimal hintereinander aufgerufen. Um wie viel erhöht sich `count`, und warum?**
<details><summary>Lösung</summary>

Nur um **1**. `count` ist ein Schnappschuss des aktuellen Renderdurchlaufs, alle drei Aufrufe rechnen mit demselben alten Wert. Mit `setCount((prev) => prev + 1)` erhöht sich der Wert um 3.
</details>

**9. Mit welchen Array-Funktionen ändert bzw. entfernt man Elemente in einem State-Array, und warum nicht mit `push()` oder `splice()`?**
<details><summary>Lösung</summary>

Ändern mit `map()`, Entfernen mit `filter()`, Hinzufügen mit Spread `[...prev, neu]`. `push()` und `splice()` verändern das bestehende Array. Die Referenz bleibt gleich, React erkennt keine Änderung und rendert nicht neu.
</details>

### useEffect

**10. Wann läuft ein Effekt mit `[]`, wann mit `[userId]`, wann ohne Dependency Array?**
<details><summary>Lösung</summary>

- `[]`: einmal nach dem ersten Rendern.
- `[userId]`: nach dem ersten Rendern und jedes Mal, wenn sich `userId` ändert.
- ohne Array: nach jedem Rendern.
</details>

**11. Wann wird die Cleanup-Funktion aufgerufen?**
<details><summary>Lösung</summary>

Bevor der Effekt erneut ausgeführt wird (weil sich eine Abhängigkeit geändert hat) und wenn die Komponente entfernt wird (Unmount).
</details>

**12. Warum wird ein Effekt in der Entwicklung zweimal ausgeführt?**
<details><summary>Lösung</summary>

`<StrictMode>` simuliert im Entwicklungsmodus Mount → Unmount → Mount, um fehlende Cleanups sichtbar zu machen. Im Produktions-Build passiert das nicht.
</details>

**13. Was gehört ins Dependency Array?**
<details><summary>Lösung</summary>

Alle Werte aus der Komponente (Props, State, abgeleitete Werte, Funktionen), die im Effekt verwendet werden und sich ändern können. Nicht nötig sind Konstanten außerhalb der Komponente und die Setter-Funktionen von `useState`.
</details>

### API-Aufrufe

**14. Warum darf die Effekt-Funktion nicht `async` sein?**
<details><summary>Lösung</summary>

Eine `async`-Funktion gibt immer ein Promise zurück. React erwartet von der Effekt-Funktion aber entweder nichts oder eine Cleanup-Funktion. Deshalb definiert man eine `async`-Funktion **innerhalb** des Effekts und ruft sie auf.
</details>

**15. Warum muss man `res.ok` prüfen?**
<details><summary>Lösung</summary>

`fetch` wirft nur bei Netzwerkfehlern eine Exception. Bei HTTP-Fehlern wie 404 oder 500 ist das Promise erfolgreich, `res.ok` ist dann aber `false`.
</details>

**16. Eine Detailseite zeigt immer dasselbe Produkt, obwohl sich die Prop `productId` ändert. Was ist der wahrscheinlichste Fehler?**
<details><summary>Lösung</summary>

`productId` fehlt im Dependency Array (z. B. `[]` statt `[productId]`). Der Effekt läuft dadurch nur beim ersten Rendern.
</details>

**17. Was ist eine Race Condition bei API-Aufrufen, und wie verhindert man sie?**
<details><summary>Lösung</summary>

Mehrere Anfragen laufen gleichzeitig, und eine ältere, langsamere Antwort überschreibt eine neuere. Lösung: `AbortController` verwenden und im Cleanup `controller.abort()` aufrufen, damit veraltete Anfragen abgebrochen werden.
</details>

**18. Warum garantiert `as ProductsResponse` nicht, dass die Daten stimmen?**
<details><summary>Lösung</summary>

`as` ist eine Typ-Behauptung für den Compiler, keine Prüfung zur Laufzeit. Weicht die echte API-Antwort ab, bemerkt TypeScript das nicht. Echte Validierung bieten Bibliotheken wie Zod.
</details>