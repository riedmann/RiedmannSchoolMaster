# React & TypeScript – Beispielsammlung

> **Themen:** Array-Funktionen `map()`, `filter()`, `forEach()` · `useState` · `useEffect` · API-Aufrufe mit `useEffect`
> **Begleitend zu:** *React & TypeScript – Schulungsunterlagen*
> **Konvention:** Alle Beispiele sind **explizit typisiert** (Variablen, Parameter, Rückgabewerte, Hooks). Jede Datei ist vollständig und kann direkt in ein Vite-Projekt (`npm create vite@latest -- --template react-ts`) kopiert werden.
> **Test-API:** [dummyjson.com](https://dummyjson.com) (frei, ohne Anmeldung)

---

## Inhaltsverzeichnis

**Teil A – Array-Funktionen**
- [A1 – `map()`: Werte umwandeln](#a1--map-werte-umwandeln)
- [A2 – `filter()`: Elemente auswählen](#a2--filter-elemente-auswählen)
- [A3 – `forEach()`: Aktionen für jedes Element](#a3--foreach-aktionen-für-jedes-element)
- [A4 – Kombiniert: Verkaufsbericht](#a4--kombiniert-verkaufsbericht)

**Teil B – useState**
- [B1 – Zähler](#b1--zähler)
- [B2 – Eingabefeld und Schalter](#b2--eingabefeld-und-schalter)
- [B3 – Objekt im State: Profilformular](#b3--objekt-im-state-profilformular)
- [B4 – Array im State: Todo-Liste](#b4--array-im-state-todo-liste)

**Teil C – useEffect**
- [C1 – Dokumenttitel synchronisieren](#c1--dokumenttitel-synchronisieren)
- [C2 – Die drei Varianten des Dependency Arrays](#c2--die-drei-varianten-des-dependency-arrays)
- [C3 – Timer mit Cleanup](#c3--timer-mit-cleanup)
- [C4 – Event-Listener mit Cleanup](#c4--event-listener-mit-cleanup)

**Teil D – API-Aufrufe mit useEffect**
- [D0 – Gemeinsame Typen](#d0--gemeinsame-typen)
- [D1 – Liste einmalig laden (`[]`)](#d1--liste-einmalig-laden-)
- [D2 – Detail neu laden, wenn sich die ID ändert (`[id]`)](#d2--detail-neu-laden-wenn-sich-die-id-ändert-id)
- [D3 – Suche mit Debounce (`[query]`)](#d3--suche-mit-debounce-query)
- [D4 – Ladezustand als Discriminated Union](#d4--ladezustand-als-discriminated-union)
- [D5 – Wiederverwendbarer Hook `useFetch<T>`](#d5--wiederverwendbarer-hook-usefetcht)

**Teil E – Übungen mit Lösungen**

---

# Teil A – Array-Funktionen

## A1 – `map()`: Werte umwandeln

`map()` erzeugt ein **neues Array gleicher Länge**. Jedes Element wird durch den Rückgabewert der Callback-Funktion ersetzt.

```ts
// beispiele/a1-map.ts

// 1) Zahlen umwandeln
const prices: number[] = [10, 25.5, 99.99];
const withTax: number[] = prices.map((price: number): number => price * 1.2);
console.log(withTax); // [12, 30.599999999999998, 119.98799999999999]  -> Gleitkomma-Rundung!
// Für die Anzeige daher toFixed(2) verwenden, siehe nächstes Beispiel

// 2) Zahl -> String (Ergebnistyp ändert sich)
const labels: string[] = prices.map((price: number): string => `${price.toFixed(2)} €`);
console.log(labels); // ['10.00 €', '25.50 €', '99.99 €']

// 3) Objekte -> einzelne Eigenschaft
interface User {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
}

const users: User[] = [
  { id: 1, firstName: 'Anna', lastName: 'Huber', age: 28 },
  { id: 2, firstName: 'Ben', lastName: 'Gruber', age: 17 },
  { id: 3, firstName: 'Clara', lastName: 'Bauer', age: 35 },
];

const names: string[] = users.map((u: User): string => `${u.firstName} ${u.lastName}`);
console.log(names); // ['Anna Huber', 'Ben Gruber', 'Clara Bauer']

// 4) Objekte -> neue Objekte (anderer Typ)
interface UserOption {
  value: number;
  label: string;
}

const options: UserOption[] = users.map(
  (u: User): UserOption => ({ value: u.id, label: u.firstName })
);
console.log(options); // [{ value: 1, label: 'Anna' }, …]

// 5) Index als zweiter Parameter
const numbered: string[] = names.map((name: string, index: number): string => `${index + 1}. ${name}`);
console.log(numbered); // ['1. Anna Huber', '2. Ben Gruber', '3. Clara Bauer']

// 6) Objekt "verändern" – unveränderlich mit Spread
const older: User[] = users.map((u: User): User => ({ ...u, age: u.age + 1 }));
console.log(users[0].age, older[0].age); // 28 29  -> Original bleibt unverändert

export { withTax, labels, names, options, numbered, older };
```

> **Merke:** `map()` verändert das Original **nicht**. Das Ergebnis hat **immer dieselbe Länge** wie das Ausgangsarray.

---

## A2 – `filter()`: Elemente auswählen

`filter()` erzeugt ein **neues Array mit allen Elementen, für die die Callback-Funktion `true` liefert**. Der Typ der Elemente bleibt gleich, die Länge kann kleiner werden.

```ts
// beispiele/a2-filter.ts

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  stock: number;
}

const products: Product[] = [
  { id: 1, title: 'Kopfhörer', category: 'audio', price: 79.9, stock: 12 },
  { id: 2, title: 'Lautsprecher', category: 'audio', price: 149.0, stock: 0 },
  { id: 3, title: 'Tastatur', category: 'zubehoer', price: 49.0, stock: 30 },
  { id: 4, title: 'Maus', category: 'zubehoer', price: 25.5, stock: 0 },
  { id: 5, title: 'Monitor', category: 'bildschirm', price: 229.0, stock: 4 },
];

// 1) Einfache Bedingung
const cheap: Product[] = products.filter((p: Product): boolean => p.price < 50);
console.log(cheap.length); // 2

// 2) Mehrere Bedingungen
const audioInStock: Product[] = products.filter(
  (p: Product): boolean => p.category === 'audio' && p.stock > 0
);
console.log(audioInStock.map((p: Product): string => p.title)); // ['Kopfhörer']

// 3) Suche (Groß-/Kleinschreibung ignorieren)
const query: string = 'TAST';
const found: Product[] = products.filter((p: Product): boolean =>
  p.title.toLowerCase().includes(query.toLowerCase())
);
console.log(found.length); // 1

// 4) Element entfernen (typisch für State-Updates)
const idToRemove: number = 3;
const withoutKeyboard: Product[] = products.filter((p: Product): boolean => p.id !== idToRemove);
console.log(withoutKeyboard.length); // 4

// 5) Kein Treffer -> leeres Array (nicht undefined!)
const expensive: Product[] = products.filter((p: Product): boolean => p.price > 1000);
console.log(expensive); // []

// 6) null/undefined entfernen – mit Type Guard ändert sich der Typ
const maybeNames: (string | null)[] = ['Anna', null, 'Ben', null, 'Clara'];
const onlyNames: string[] = maybeNames.filter(
  (name: string | null): name is string => name !== null
);
console.log(onlyNames); // ['Anna', 'Ben', 'Clara']

// 7) Doppelte Werte entfernen (Index-Trick)
const categories: string[] = products.map((p: Product): string => p.category);
const uniqueCategories: string[] = categories.filter(
  (c: string, index: number, all: string[]): boolean => all.indexOf(c) === index
);
console.log(uniqueCategories); // ['audio', 'zubehoer', 'bildschirm']

export { cheap, audioInStock, found, withoutKeyboard, expensive, onlyNames, uniqueCategories };
```

> **Merke:** Die Callback-Funktion von `filter()` ist ein **Prädikat** (liefert `boolean`). Mit einem **Type Guard** (`name is string`) weiß TypeScript, dass im Ergebnis keine `null`-Werte mehr enthalten sind.

---

## A3 – `forEach()`: Aktionen für jedes Element

`forEach()` führt eine Funktion für **jedes Element** aus und gibt **nichts zurück** (`void`). Es eignet sich für **Seiteneffekte**: Ausgaben, Zählen in einer externen Variable, Daten in andere Strukturen schreiben.

```ts
// beispiele/a3-foreach.ts

interface OrderItem {
  title: string;
  price: number;
  qty: number;
}

const items: OrderItem[] = [
  { title: 'Kopfhörer', price: 79.9, qty: 1 },
  { title: 'Kabel', price: 9.9, qty: 3 },
  { title: 'Tasche', price: 19.0, qty: 2 },
];

// 1) Ausgabe
items.forEach((item: OrderItem, index: number): void => {
  console.log(`${index + 1}. ${item.title} – ${item.qty} × ${item.price.toFixed(2)} €`);
});

// 2) Summe in externer Variable aufbauen
let total: number = 0;
items.forEach((item: OrderItem): void => {
  total += item.price * item.qty;
});
console.log(`Summe: ${total.toFixed(2)} €`); // Summe: 147.60 €

// 3) Daten in eine Map schreiben (Lookup-Tabelle)
const priceByTitle: Map<string, number> = new Map<string, number>();
items.forEach((item: OrderItem): void => {
  priceByTitle.set(item.title, item.price);
});
console.log(priceByTitle.get('Kabel')); // 9.9

// 4) Gruppieren in ein Record-Objekt
interface Sale {
  category: string;
  amount: number;
}

const sales: Sale[] = [
  { category: 'audio', amount: 120 },
  { category: 'zubehoer', amount: 40 },
  { category: 'audio', amount: 80 },
];

const sumByCategory: Record<string, number> = {};
sales.forEach((s: Sale): void => {
  sumByCategory[s.category] = (sumByCategory[s.category] ?? 0) + s.amount;
});
console.log(sumByCategory); // { audio: 200, zubehoer: 40 }

// 5) ❌ Häufiger Fehler: forEach liefert KEIN neues Array
const result: void = items.forEach((item: OrderItem): number => item.qty * 2);
console.log(result); // undefined  -> für Umwandlungen map() verwenden!

const doubled: number[] = items.map((item: OrderItem): number => item.qty * 2);
console.log(doubled); // [2, 6, 4]

export { total, priceByTitle, sumByCategory, doubled };
```

> **Merke:**
> - `forEach()` gibt `undefined` zurück und lässt sich **nicht verketten**.
> - Es kann **nicht abgebrochen** werden (`break` funktioniert nicht). Wer früh aufhören will, nimmt `for…of`, `some()` oder `find()`.
> - In React wird `forEach()` **nicht zum Rendern** verwendet, dafür gibt es `map()`.

---

## A4 – Kombiniert: Verkaufsbericht

Die Funktionen lassen sich **verketten**, weil `map()` und `filter()` wieder ein Array liefern.

```ts
// beispiele/a4-kombiniert.ts

interface Order {
  id: number;
  customer: string;
  total: number;
  status: 'open' | 'paid' | 'cancelled';
}

const orders: Order[] = [
  { id: 101, customer: 'Anna', total: 120.0, status: 'paid' },
  { id: 102, customer: 'Ben', total: 35.5, status: 'cancelled' },
  { id: 103, customer: 'Clara', total: 89.9, status: 'paid' },
  { id: 104, customer: 'David', total: 250.0, status: 'open' },
  { id: 105, customer: 'Eva', total: 15.0, status: 'paid' },
];

// Bezahlte Bestellungen über 50 € als Textzeilen
const reportLines: string[] = orders
  .filter((o: Order): boolean => o.status === 'paid')       // 1. auswählen
  .filter((o: Order): boolean => o.total > 50)              // 2. weiter einschränken
  .map((o: Order): string => `#${o.id} ${o.customer}: ${o.total.toFixed(2)} €`); // 3. umwandeln

reportLines.forEach((line: string): void => console.log(line)); // 4. ausgeben
// #101 Anna: 120.00 €
// #103 Clara: 89.90 €

// Umsatz aller bezahlten Bestellungen
let revenue: number = 0;
orders
  .filter((o: Order): boolean => o.status === 'paid')
  .forEach((o: Order): void => {
    revenue += o.total;
  });
console.log(`Umsatz: ${revenue.toFixed(2)} €`); // Umsatz: 224.90 €

// Alternative für Summen: reduce()
const revenue2: number = orders
  .filter((o: Order): boolean => o.status === 'paid')
  .reduce((sum: number, o: Order): number => sum + o.total, 0);

export { reportLines, revenue, revenue2 };
```

**Ablauf der Kette:**

```
orders (5)  ──filter(paid)──▶  3  ──filter(>50)──▶  2  ──map(Text)──▶  2 Strings  ──forEach──▶ Konsole
```

---

# Teil B – useState

## B1 – Zähler

```tsx
// beispiele/b1-counter.tsx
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

**Was passiert bei einem Klick auf „+“?**
1. `increment()` ruft `setCount(...)` auf.
2. React merkt sich den neuen Wert und plant ein **Re-Render**.
3. `Counter()` wird erneut ausgeführt, `count` hat jetzt den neuen Wert.
4. React aktualisiert nur den geänderten Text im DOM.

---

## B2 – Eingabefeld und Schalter

```tsx
// beispiele/b2-input-toggle.tsx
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

> **Controlled Input:** `value={name}` und `onChange` sorgen dafür, dass der State die einzige Quelle der Wahrheit ist.

---

## B3 – Objekt im State: Profilformular

```tsx
// beispiele/b3-object-state.tsx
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

> ❌ **Falsch:** `profile.age = 29; setProfile(profile);` verändert das bestehende Objekt. React vergleicht die Referenz, sieht „gleiches Objekt“ und rendert **nicht** neu.

---

## B4 – Array im State: Todo-Liste

Dieses Beispiel verbindet **useState** mit **map()** und **filter()**.

```tsx
// beispiele/b4-todo-list.tsx
import { useState } from 'react';
import type { ChangeEvent, FormEvent, JSX } from 'react';

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

type FilterMode = 'all' | 'open' | 'done';

export function TodoList(): JSX.Element {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'React lernen', done: true },
    { id: 2, text: 'TypeScript üben', done: false },
  ]);
  const [text, setText] = useState<string>('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');

  // HINZUFÜGEN – Spread
  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    const trimmed: string = text.trim();
    if (trimmed === '') return;

    const newTodo: Todo = { id: Date.now(), text: trimmed, done: false };
    setTodos((prev: Todo[]): Todo[] => [...prev, newTodo]);
    setText('');
  }

  // ÄNDERN – map()
  function toggleTodo(id: number): void {
    setTodos((prev: Todo[]): Todo[] =>
      prev.map((t: Todo): Todo => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  // ENTFERNEN – filter()
  function removeTodo(id: number): void {
    setTodos((prev: Todo[]): Todo[] => prev.filter((t: Todo): boolean => t.id !== id));
  }

  // ALLE ERLEDIGTEN ENTFERNEN – filter()
  function clearDone(): void {
    setTodos((prev: Todo[]): Todo[] => prev.filter((t: Todo): boolean => !t.done));
  }

  // ABGELEITETE WERTE – filter() beim Rendern, kein zusätzlicher State
  const visibleTodos: Todo[] = todos.filter((t: Todo): boolean => {
    if (filterMode === 'open') return !t.done;
    if (filterMode === 'done') return t.done;
    return true;
  });
  const openCount: number = todos.filter((t: Todo): boolean => !t.done).length;

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e: ChangeEvent<HTMLInputElement>): void => setText(e.target.value)}
          placeholder="Neue Aufgabe"
        />
        <button type="submit">Hinzufügen</button>
      </form>

      <div>
        <button onClick={(): void => setFilterMode('all')}>Alle</button>
        <button onClick={(): void => setFilterMode('open')}>Offen</button>
        <button onClick={(): void => setFilterMode('done')}>Erledigt</button>
      </div>

      {/* RENDERN – map() */}
      <ul>
        {visibleTodos.map((t: Todo): JSX.Element => (
          <li key={t.id}>
            <input type="checkbox" checked={t.done} onChange={(): void => toggleTodo(t.id)} />
            <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span>
            <button onClick={(): void => removeTodo(t.id)}>✕</button>
          </li>
        ))}
      </ul>

      <p>{openCount} offen</p>
      <button onClick={clearDone}>Erledigte entfernen</button>
    </div>
  );
}
```

| Aktion | Array-Funktion | Warum? |
|--------|---------------|--------|
| Hinzufügen | `[...prev, neu]` | neues Array mit zusätzlichem Element |
| Ändern | `map()` | gleiche Länge, ein Element ersetzt |
| Entfernen | `filter()` | kürzeres Array |
| Anzeigen | `map()` → JSX | jedes Element wird zu einem `<li>` |
| Zählen / Filtern für Anzeige | `filter().length` | abgeleiteter Wert |

---

# Teil C – useEffect

## C1 – Dokumenttitel synchronisieren

```tsx
// beispiele/c1-document-title.tsx
import { useEffect, useState } from 'react';
import type { JSX } from 'react';

export function TitleCounter(): JSX.Element {
  const [count, setCount] = useState<number>(0);

  useEffect((): void => {
    document.title = `Du hast ${count}× geklickt`;
  }, [count]);   // läuft beim ersten Rendern und immer, wenn count sich ändert

  return <button onClick={(): void => setCount((c: number): number => c + 1)}>Klick ({count})</button>;
}
```

---

## C2 – Die drei Varianten des Dependency Arrays

Dieses Beispiel macht in der Browser-Konsole sichtbar, **wann** welcher Effekt läuft.

```tsx
// beispiele/c2-dependency-varianten.tsx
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

**Was steht in der Konsole?**

| Aktion | ① kein Array | ② `[]` | ③ `[count]` | ④ `[count, name]` |
|--------|:-----------:|:------:|:-----------:|:-----------------:|
| Erstes Rendern | ✅ | ✅ | ✅ | ✅ |
| Button klicken (count ändert sich) | ✅ | – | ✅ | ✅ |
| Buchstabe tippen (name ändert sich) | ✅ | – | – | ✅ |

> Im Entwicklungsmodus mit `<StrictMode>` erscheinen beim ersten Rendern alle Meldungen **doppelt**. Das ist Absicht (siehe Schulungsunterlagen) und passiert im Produktions-Build nicht.

---

## C3 – Timer mit Cleanup

```tsx
// beispiele/c3-timer.tsx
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

**Ablauf:**
1. Start → `running = true` → Effekt startet ein Intervall.
2. Pause → `running = false` → React ruft **zuerst den Cleanup** des alten Effekts auf (`clearInterval`), dann den neuen Effekt (der sofort `return` macht).
3. Komponente wird entfernt → Cleanup läuft → kein „Geister-Timer“.

---

## C4 – Event-Listener mit Cleanup

```tsx
// beispiele/c4-window-size.tsx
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

> Ohne Cleanup würde bei jedem erneuten Einblenden der Komponente ein **zusätzlicher** Listener angehängt (Memory Leak).

---

# Teil D – API-Aufrufe mit useEffect

## D0 – Gemeinsame Typen

Die Typen beschreiben die Antworten von `dummyjson.com`.

```ts
// beispiele/api-types.ts
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
```

---

## D1 – Liste einmalig laden (`[]`)

```tsx
// beispiele/d1-product-list.tsx
import { useEffect, useState } from 'react';
import type { JSX } from 'react';
import type { Product, ProductsResponse } from './api-types';

export function ProductList(): JSX.Element {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect((): (() => void) => {
    const controller: AbortController = new AbortController();

    // async-Funktion INNERHALB des Effekts
    async function loadProducts(): Promise<void> {
      try {
        const response: Response = await fetch('https://dummyjson.com/products?limit=10', {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`HTTP-Fehler ${response.status}`);
        }
        const data: ProductsResponse = (await response.json()) as ProductsResponse;
        setProducts(data.products);
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    void loadProducts();

    return (): void => controller.abort();   // Cleanup: Anfrage abbrechen
  }, []);   // [] -> nur einmal beim Mount laden

  if (loading) return <p>Lade Produkte…</p>;
  if (error !== null) return <p style={{ color: 'red' }}>Fehler: {error}</p>;

  return (
    <ul>
      {products.map((p: Product): JSX.Element => (
        <li key={p.id}>
          {p.title} – {p.price.toFixed(2)} €
        </li>
      ))}
    </ul>
  );
}
```

**Die drei Zustände eines API-Aufrufs:**

```
Mount ──▶ loading = true ──fetch──▶ ✅ Erfolg:  products = [...], loading = false
                                  └▶ ❌ Fehler:  error = '…',      loading = false
```

---

## D2 – Detail neu laden, wenn sich die ID ändert (`[id]`)

Der Effekt hängt von einer **Prop** ab. Ändert sich `productId`, wird automatisch neu geladen. Ein Cleanup bricht die alte Anfrage ab, damit keine **Race Condition** entsteht (eine langsame alte Antwort überschreibt die neue).

```tsx
// beispiele/d2-product-detail.tsx
import { useEffect, useState } from 'react';
import type { JSX } from 'react';
import type { Product } from './api-types';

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

> **Merke:** Alles, was im Effekt verwendet wird und sich ändern kann (Props, State), gehört ins Dependency Array. Fehlt `productId`, würde die Komponente immer das erste Produkt zeigen.

---

## D3 – Suche mit Debounce (`[query]`)

Bei jeder Eingabe ändert sich `query`. Damit nicht bei jedem Tastendruck eine Anfrage rausgeht, wartet der Effekt 400 ms. Tippt man weiter, räumt der Cleanup den alten Timer weg.

```tsx
// beispiele/d3-product-search.tsx
import { useEffect, useState } from 'react';
import type { ChangeEvent, JSX } from 'react';
import type { Product, ProductsResponse } from './api-types';

export function ProductSearch(): JSX.Element {
  const [query, setQuery] = useState<string>('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect((): void | (() => void) => {
    const trimmed: string = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      return;                       // erst ab 2 Zeichen suchen
    }

    const controller: AbortController = new AbortController();

    const timer: ReturnType<typeof setTimeout> = setTimeout((): void => {
      setLoading(true);
      const url: string = `https://dummyjson.com/products/search?q=${encodeURIComponent(trimmed)}`;

      fetch(url, { signal: controller.signal })
        .then((res: Response): Promise<ProductsResponse> => res.json() as Promise<ProductsResponse>)
        .then((data: ProductsResponse): void => setResults(data.products))
        .catch((err: unknown): void => {
          if (err instanceof Error && err.name !== 'AbortError') console.error(err);
        })
        .finally((): void => setLoading(false));
    }, 400);

    return (): void => {
      clearTimeout(timer);          // Tippen innerhalb 400 ms -> alter Timer wird verworfen
      controller.abort();           // laufende Anfrage abbrechen
    };
  }, [query]);                      // 🔑 Effekt reagiert auf jede Änderung des Suchbegriffs

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e: ChangeEvent<HTMLInputElement>): void => setQuery(e.target.value)}
        placeholder="Produkt suchen (z. B. phone)"
      />
      {loading && <p>Suche…</p>}
      <ul>
        {results.map((p: Product): JSX.Element => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
      {!loading && query.trim().length >= 2 && results.length === 0 && <p>Keine Treffer.</p>}
    </div>
  );
}
```

**Zeitlicher Ablauf beim Tippen von „pho“:**

```
t=0ms    "p"   -> Effekt: Länge < 2, nichts
t=100ms  "ph"  -> Effekt: Timer A (400 ms)
t=200ms  "pho" -> Cleanup: Timer A gelöscht | Effekt: Timer B (400 ms)
t=600ms        -> Timer B feuert -> fetch("pho")
```

---

## D4 – Ladezustand als Discriminated Union

Statt drei getrennter States (`loading`, `error`, `data`) beschreibt **ein** State alle möglichen Zustände. Unmögliche Kombinationen (z. B. `loading = true` und gleichzeitig `error`) sind damit ausgeschlossen.

```tsx
// beispiele/d4-load-state.tsx
import { useEffect, useState } from 'react';
import type { JSX } from 'react';
import type { Product, ProductsResponse } from './api-types';

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; products: Product[] };

export function CategoryProducts({ category }: { category: string }): JSX.Element {
  const [state, setState] = useState<LoadState>({ status: 'loading' });

  useEffect((): (() => void) => {
    const controller: AbortController = new AbortController();
    setState({ status: 'loading' });

    async function load(): Promise<void> {
      try {
        const res: Response = await fetch(
          `https://dummyjson.com/products/category/${encodeURIComponent(category)}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: ProductsResponse = (await res.json()) as ProductsResponse;
        setState({ status: 'success', products: data.products });
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setState({ status: 'error', message: err.message });
        }
      }
    }

    void load();
    return (): void => controller.abort();
  }, [category]);

  // TypeScript kennt in jedem Zweig die passenden Felder
  switch (state.status) {
    case 'loading':
      return <p>Lade {category}…</p>;
    case 'error':
      return <p>Fehler: {state.message}</p>;           // message existiert nur hier
    case 'success':
      return (
        <ul>
          {state.products.map((p: Product): JSX.Element => (   // products existiert nur hier
            <li key={p.id}>{p.title}</li>
          ))}
        </ul>
      );
  }
}
```

---

## D5 – Wiederverwendbarer Hook `useFetch<T>`

Wiederkehrende Lade-Logik wird in einen **generischen Custom Hook** ausgelagert.

```tsx
// beispiele/d5-use-fetch.tsx
import { useEffect, useState } from 'react';
import type { JSX } from 'react';
import type { Product, ProductsResponse } from './api-types';

export interface FetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useFetch<T>(url: string): FetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect((): (() => void) => {
    const controller: AbortController = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((res: Response): Promise<T> => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<T>;
      })
      .then((json: T): void => setData(json))
      .catch((err: unknown): void => {
        if (err instanceof Error && err.name !== 'AbortError') setError(err.message);
      })
      .finally((): void => setLoading(false));

    return (): void => controller.abort();
  }, [url]);   // 🔑 neue URL -> neu laden

  return { data, loading, error };
}

// Verwendung 1: Liste
export function TopProducts(): JSX.Element {
  const { data, loading, error }: FetchResult<ProductsResponse> =
    useFetch<ProductsResponse>('https://dummyjson.com/products?limit=5&sortBy=rating&order=desc');

  if (loading) return <p>Lade…</p>;
  if (error !== null || data === null) return <p>Fehler: {error}</p>;

  return (
    <ol>
      {data.products.map((p: Product): JSX.Element => (
        <li key={p.id}>{p.title} (⭐ {p.rating})</li>
      ))}
    </ol>
  );
}

// Verwendung 2: Einzelnes Produkt
export function ProductTitle({ id }: { id: number }): JSX.Element {
  const { data, loading }: FetchResult<Product> = useFetch<Product>(`https://dummyjson.com/products/${id}`);
  if (loading || data === null) return <span>…</span>;
  return <span>{data.title}</span>;
}
```

---

# Teil E – Übungen mit Lösungen

## Übung 1 – Array-Funktionen

Gegeben:

```ts
interface Student {
  name: string;
  grade: number;      // 1 (sehr gut) bis 5 (nicht genügend)
  present: boolean;
}

const students: Student[] = [
  { name: 'Anna', grade: 1, present: true },
  { name: 'Ben', grade: 4, present: false },
  { name: 'Clara', grade: 2, present: true },
  { name: 'David', grade: 5, present: true },
  { name: 'Eva', grade: 3, present: true },
];
```

a) Erzeuge ein Array mit allen Namen (`string[]`).
b) Erzeuge ein Array mit allen anwesenden Schülerinnen und Schülern.
c) Erzeuge ein Array mit Texten wie `"Anna: bestanden"` bzw. `"David: nicht bestanden"` (Note 5 = nicht bestanden).
d) Gib mit `forEach()` alle Namen derer aus, die eine Note besser als 3 haben.

<details>
<summary><strong>Lösung</strong></summary>

```ts
// beispiele/e1-loesung.ts
interface Student {
  name: string;
  grade: number;
  present: boolean;
}

const students: Student[] = [
  { name: 'Anna', grade: 1, present: true },
  { name: 'Ben', grade: 4, present: false },
  { name: 'Clara', grade: 2, present: true },
  { name: 'David', grade: 5, present: true },
  { name: 'Eva', grade: 3, present: true },
];

// a)
const names: string[] = students.map((s: Student): string => s.name);

// b)
const present: Student[] = students.filter((s: Student): boolean => s.present);

// c)
const results: string[] = students.map(
  (s: Student): string => `${s.name}: ${s.grade < 5 ? 'bestanden' : 'nicht bestanden'}`
);

// d)
students
  .filter((s: Student): boolean => s.grade < 3)
  .forEach((s: Student): void => console.log(s.name));   // Anna, Clara

export { names, present, results };
```
</details>

---

## Übung 2 – useState mit Array

Baue eine Komponente `ShoppingList`:
- Eingabefeld + Button „Hinzufügen“ (Artikelname)
- Liste aller Artikel mit „Entfernen“-Button
- Anzeige: „X Artikel auf der Liste“
- Doppelte Einträge sollen nicht hinzugefügt werden

<details>
<summary><strong>Lösung</strong></summary>

```tsx
// beispiele/e2-loesung.tsx
import { useState } from 'react';
import type { ChangeEvent, FormEvent, JSX } from 'react';

export function ShoppingList(): JSX.Element {
  const [items, setItems] = useState<string[]>([]);
  const [input, setInput] = useState<string>('');

  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    const name: string = input.trim();
    if (name === '') return;

    const exists: boolean = items.filter(
      (i: string): boolean => i.toLowerCase() === name.toLowerCase()
    ).length > 0;
    if (exists) return;

    setItems((prev: string[]): string[] => [...prev, name]);
    setInput('');
  }

  function remove(name: string): void {
    setItems((prev: string[]): string[] => prev.filter((i: string): boolean => i !== name));
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e: ChangeEvent<HTMLInputElement>): void => setInput(e.target.value)}
        />
        <button type="submit">Hinzufügen</button>
      </form>
      <ul>
        {items.map((i: string): JSX.Element => (
          <li key={i}>
            {i} <button onClick={(): void => remove(i)}>Entfernen</button>
          </li>
        ))}
      </ul>
      <p>{items.length} Artikel auf der Liste</p>
    </div>
  );
}
```

> `items.some(...)` wäre für die Duplikatprüfung noch kürzer, hier bewusst mit `filter()` gelöst.
</details>

---

## Übung 3 – useEffect mit API und Parameter

Baue eine Komponente `UserPosts`, die über ein Dropdown einen Benutzer (ID 1–5) auswählt und die Beiträge dieses Benutzers von `https://dummyjson.com/posts/user/{id}` lädt. Antwortformat: `{ posts: { id: number; title: string; body: string }[] }`.
- Beim Wechsel des Benutzers sollen die Beiträge neu geladen werden.
- Zeige „Lade…“ während des Ladens.
- Brich veraltete Anfragen ab.

<details>
<summary><strong>Lösung</strong></summary>

```tsx
// beispiele/e3-loesung.tsx
import { useEffect, useState } from 'react';
import type { ChangeEvent, JSX } from 'react';

interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostsResponse {
  posts: Post[];
}

const USER_IDS: number[] = [1, 2, 3, 4, 5];

export function UserPosts(): JSX.Element {
  const [userId, setUserId] = useState<number>(1);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect((): (() => void) => {
    const controller: AbortController = new AbortController();
    setLoading(true);

    fetch(`https://dummyjson.com/posts/user/${userId}`, { signal: controller.signal })
      .then((res: Response): Promise<PostsResponse> => res.json() as Promise<PostsResponse>)
      .then((data: PostsResponse): void => {
        setPosts(data.posts);
        setLoading(false);
      })
      .catch((err: unknown): void => {
        if (err instanceof Error && err.name !== 'AbortError') {
          console.error(err);
          setLoading(false);
        }
      });

    return (): void => controller.abort();
  }, [userId]);   // neu laden bei Benutzerwechsel

  return (
    <div>
      <select
        value={userId}
        onChange={(e: ChangeEvent<HTMLSelectElement>): void => setUserId(Number(e.target.value))}
      >
        {USER_IDS.map((id: number): JSX.Element => (
          <option key={id} value={id}>Benutzer {id}</option>
        ))}
      </select>

      {loading ? (
        <p>Lade…</p>
      ) : (
        <ul>
          {posts.map((p: Post): JSX.Element => (
            <li key={p.id}>
              <strong>{p.title}</strong>
            </li>
          ))}
        </ul>
      )}
      {!loading && posts.length === 0 && <p>Keine Beiträge.</p>}
    </div>
  );
}
```
</details>