# Sprint – TypeScript Array-Funktionen – Lernunterlagen

> **Inhalt:** `forEach()`, `map()`, `filter()`, `find()`, `some()`
> **Siehe auch:** `Arrays_1_Themenuebersicht.md` (Kompetenzen) · `Arrays_3_Aufgaben.md` (Aufgaben)
> **Bilder:** im Ordner `array_bilder/` neben dieser Datei
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** auf **Englisch**, Code **explizit typisiert**
> Alle Ausgaben in diesen Unterlagen wurden durch Ausführen des Codes überprüft.

---

## Inhaltsverzeichnis

1. [Grundlagen](#1-grundlagen)
2. [forEach()](#2-foreach)
3. [map()](#3-map)
4. [filter()](#4-filter)
5. [find()](#5-find)
6. [some()](#6-some)
7. [Vergleich und Auswahl](#7-vergleich-und-auswahl)
8. [Verkettung](#8-verkettung)
9. [Ausblick: Array-Funktionen in React](#9-ausblick-array-funktionen-in-react)
10. [Häufige Fehler](#10-häufige-fehler)
11. [Spickzettel](#11-spickzettel)

---

## 1. Grundlagen

### 1.1 Beispieldaten

Alle Beispiele verwenden diese Daten:

```ts
interface Student {
  id: number;
  name: string;
  className: string;
  grade: number;      // 1 (Sehr gut) bis 5 (Nicht genügend)
  isPresent: boolean;
}

const students: Student[] = [
  { id: 1, name: 'Anna',  className: '3AHIF', grade: 1, isPresent: true },
  { id: 2, name: 'Ben',   className: '3BHIF', grade: 4, isPresent: false },
  { id: 3, name: 'Clara', className: '3AHIF', grade: 2, isPresent: true },
  { id: 4, name: 'David', className: '3AHIF', grade: 5, isPresent: true },
  { id: 5, name: 'Emma',  className: '3BHIF', grade: 3, isPresent: true },
];
```

`Student[]` bedeutet: ein Array, in dem **jedes Element** vom Typ `Student` ist.

### 1.2 Arrow Functions

Array-Funktionen bekommen eine **Funktion als Parameter**. Meist schreibt man sie als **Arrow Function**:

```ts
// klassische Funktion
function isGood(s: Student): boolean {
  return s.grade <= 2;
}

// Arrow Function mit Block { } → return nötig
const isGood2 = (s: Student): boolean => {
  return s.grade <= 2;
};

// Arrow Function, Kurzform → Ergebnis wird automatisch zurückgegeben
const isGood3 = (s: Student): boolean => s.grade <= 2;
```

> ⚠ Mit geschweiften Klammern `{ }` braucht man **`return`**. Ohne Klammern wird der Ausdruck automatisch zurückgegeben.

### 1.3 Callback-Funktionen

Eine **Callback-Funktion** ist eine Funktion, die man an eine andere Funktion **übergibt**, damit diese sie **aufruft**. Die Array-Funktion ruft den Callback **für jedes Element** auf:

```ts
students.filter((s: Student): boolean => s.grade <= 2);
//              └──────────── Callback ────────────┘
```

Der Callback bekommt bis zu drei Parameter, meist braucht man nur die ersten beiden:

| Parameter | Bedeutung | Beispiel |
|-----------|-----------|----------|
| 1. Element | das aktuelle Element | `s: Student` |
| 2. Index | Position (beginnt bei **0**) | `index: number` |
| 3. Array | das ganze Array | selten gebraucht |

### 1.4 Warum nicht einfach eine `for`-Schleife?

```ts
// mit for-Schleife
const names1: string[] = [];
for (let i: number = 0; i < students.length; i++) {
  names1.push(students[i].name);
}

// mit map()
const names2: string[] = students.map((s: Student): string => s.name);
```

| | `for`-Schleife | Array-Funktion |
|---|---|---|
| Länge | mehrere Zeilen, Hilfsvariablen | eine Zeile |
| Lesbarkeit | „wie“ wird es gemacht | „was“ wird gemacht |
| Fehlerquellen | Index, Grenzen (`<=` statt `<`) | kaum |
| Original-Array | wird leicht versehentlich verändert | bleibt unverändert (`map`, `filter`) |

### 1.5 Überblick

![Die fünf Array-Funktionen im Überblick](array_bilder/array_funktionen.png)

---

## 2. forEach()

**Macht etwas mit jedem Element.** Liefert **nichts** zurück (`void`).

```ts
array.forEach((element: T, index: number): void => { … });
```

```ts
students.forEach((s: Student): void => {
  console.log(`${s.name} (${s.className}): ${s.grade}`);
});
```

```
Anna (3AHIF): 1
Ben (3BHIF): 4
Clara (3AHIF): 2
David (3AHIF): 5
Emma (3BHIF): 3
```

**Mit Index:**

```ts
students.forEach((s: Student, index: number): void => {
  console.log(`${index + 1}. ${s.name}`);
});
// 1. Anna   2. Ben   3. Clara   4. David   5. Emma
```

**Werte aufsummieren** (eine Variable außerhalb wird verändert):

```ts
let sum: number = 0;
students.forEach((s: Student): void => {
  sum += s.grade;
});
console.log('Durchschnitt:', sum / students.length);   // Durchschnitt: 3
```

> **Einsatz:** Ausgaben, Logging, Werte zählen oder summieren, etwas für jedes Element auslösen.
> ⚠ Das Ergebnis von `forEach()` ist **immer `undefined`**. Wer ein neues Array will, nimmt `map()` oder `filter()`.

---

## 3. map()

**Macht aus jedem Element ein neues Element.** Liefert ein **neues Array mit gleicher Länge**.

```ts
array.map((element: T, index: number): U => newElement);   // Ergebnis: U[]
```

### 3.1 Einfache Beispiele

```ts
const numbers: number[] = [1, 2, 3, 4];
const doubled: number[] = numbers.map((n: number): number => n * 2);
console.log(numbers, doubled);   // [ 1, 2, 3, 4 ] [ 2, 4, 6, 8 ]
```

Das **Original bleibt unverändert**.

```ts
const names: string[] = students.map((s: Student): string => s.name);
// [ 'Anna', 'Ben', 'Clara', 'David', 'Emma' ]
```

Aus einem `Student[]` wird ein `string[]`. **Der Typ kann sich ändern**, die Länge nicht.

**Mit Index:**

```ts
const labels: string[] = students.map((s: Student, index: number): string => `${index + 1}. ${s.name}`);
// [ '1. Anna', '2. Ben', '3. Clara', '4. David', '5. Emma' ]
```

### 3.2 Objekte umformen

```ts
interface StudentSummary {
  name: string;
  passed: boolean;
}

const summaries: StudentSummary[] = students.map((s: Student): StudentSummary => ({
  name: s.name,
  passed: s.grade < 5,
}));
// [ { name: 'Anna', passed: true }, …, { name: 'David', passed: false }, … ]
```

> ⚠ Gibt man ein Objekt in der Kurzform zurück, muss es in **runden Klammern** stehen: `=> ({ … })`. Sonst hält TypeScript `{ }` für einen Funktionsblock.

### 3.3 Ein Element ändern (geänderte Kopie)

```ts
const improved: Student[] = students.map((s: Student): Student =>
  s.id === 2 ? { ...s, grade: 3 } : s
);
console.log(improved[1]);   // { id: 2, name: 'Ben', …, grade: 3, … }
console.log(students[1]);   // { id: 2, name: 'Ben', …, grade: 4, … }  ← Original unverändert
```

Für das gesuchte Element wird mit Spread `{ ...s, grade: 3 }` eine **Kopie** erzeugt, alle anderen werden unverändert übernommen.

> **Einsatz:** Werte umrechnen, Eigenschaften herausholen, Objekte umformen, ein Element in einer Kopie ändern.

---

## 4. filter()

**Behält nur die Elemente, für die der Callback `true` liefert.** Liefert ein **neues Array** mit **0 bis allen** Elementen. Der Typ bleibt gleich.

```ts
array.filter((element: T, index: number): boolean => condition);   // Ergebnis: T[]
```

```ts
const present: Student[] = students.filter((s: Student): boolean => s.isPresent);
// Anna, Clara, David, Emma

const goodIn3A: Student[] = students.filter(
  (s: Student): boolean => s.className === '3AHIF' && s.grade <= 2
);
// Anna, Clara
```

**Kein Treffer** → **leeres Array** (nicht `undefined`):

```ts
const none: Student[] = students.filter((s: Student): boolean => s.grade === 6);
console.log(none, none.length);   // [] 0
```

**Ein Element entfernen** (Kopie ohne das Element):

```ts
const withoutBen: Student[] = students.filter((s: Student): boolean => s.id !== 2);
console.log(withoutBen.length, students.length);   // 4 5
```

> **Einsatz:** Suchen, Filtern nach Kategorie, Elemente entfernen.

---

## 5. find()

**Liefert das erste Element, für das der Callback `true` liefert.** Gibt es keines, kommt **`undefined`** zurück. Rückgabetyp: **`T | undefined`**.

```ts
array.find((element: T, index: number): boolean => condition);   // Ergebnis: T | undefined
```

```ts
const clara: Student | undefined = students.find((s: Student): boolean => s.name === 'Clara');
// { id: 3, name: 'Clara', className: '3AHIF', grade: 2, isPresent: true }

const firstIn3B: Student | undefined = students.find((s: Student): boolean => s.className === '3BHIF');
console.log(firstIn3B?.name);   // Ben  ← nur das ERSTE, Emma wird nicht mehr geprüft

const nobody: Student | undefined = students.find((s: Student): boolean => s.id === 99);
console.log(nobody);            // undefined
```

### 5.1 `undefined` behandeln

TypeScript erlaubt den Zugriff auf `nobody.name` **nicht**, solange `undefined` möglich ist. Drei Möglichkeiten:

```ts
// 1. mit if prüfen
if (nobody !== undefined) {
  console.log(nobody.name);
} else {
  console.log('Nicht gefunden');
}

// 2. Optional Chaining ?. → liefert undefined statt Absturz
console.log(firstIn3B?.name);

// 3. mit ?? einen Ersatzwert angeben
console.log(nobody?.name ?? 'unbekannt');   // unbekannt
```

> ⚠ `const s: Student = students.find(…)` liefert den Fehler
> `Type 'Student | undefined' is not assignable to type 'Student'.`

### 5.2 `filter()` oder `find()`?

| | `filter()` | `find()` |
|---|---|---|
| Ergebnis | **Array** (`Student[]`) | **ein Element** (`Student \| undefined`) |
| Treffer | **alle** | nur der **erste** |
| Kein Treffer | `[]` | `undefined` |
| Typisch | „alle aus der 3AHIF“ | „der Schüler mit id 3“ |

---

## 6. some()

**Prüft, ob mindestens ein Element die Bedingung erfüllt.** Liefert **`true` oder `false`**.

```ts
array.some((element: T, index: number): boolean => condition);   // Ergebnis: boolean
```

```ts
const hasFail: boolean = students.some((s: Student): boolean => s.grade === 5);           // true
const hasAbsent: boolean = students.some((s: Student): boolean => !s.isPresent);          // true
const has4C: boolean = students.some((s: Student): boolean => s.className === '4CHIF');   // false
```

`some()` hört auf, sobald es **ein** `true` gefunden hat. Bei einem **leeren** Array ist das Ergebnis immer `false`.

> **Gegenstück:** `every()` prüft, ob **alle** Elemente die Bedingung erfüllen.
> `students.every((s: Student): boolean => s.grade <= 5)` → `true`

> **Einsatz:** Gibt es einen Fehler? Ist etwas schon vorhanden? Darf ein Button aktiv sein?

---

## 7. Vergleich und Auswahl

| Funktion | Callback liefert | Ergebnis | Länge / Wert | Original verändert? |
|----------|------------------|----------|--------------|---------------------|
| `forEach()` | `void` | `undefined` | – | nein (außer man ändert es selbst) |
| `map()` | neues Element `U` | `U[]` | **gleich** lang | nein |
| `filter()` | `boolean` | `T[]` | **0 bis gleich** lang | nein |
| `find()` | `boolean` | `T \| undefined` | **ein** Element | nein |
| `some()` | `boolean` | `boolean` | `true` / `false` | nein |

**Welche Funktion brauche ich?**

| Ich will … | Funktion |
|------------|----------|
| … jedes Element ausgeben oder mitzählen | `forEach()` |
| … aus jedem Element etwas anderes machen | `map()` |
| … nur bestimmte Elemente behalten | `filter()` |
| … genau **ein** bestimmtes Element | `find()` |
| … wissen, **ob es** ein passendes Element gibt | `some()` |

---

## 8. Verkettung

`map()` und `filter()` liefern wieder ein Array. Darauf kann man direkt die nächste Funktion aufrufen:

```ts
const presentNames3A: string[] = students
  .filter((s: Student): boolean => s.className === '3AHIF')   // Anna, Clara, David
  .filter((s: Student): boolean => s.isPresent)                // Anna, Clara, David
  .map((s: Student): string => s.name.toUpperCase());          // Namen in Großbuchstaben

console.log(presentNames3A);   // [ 'ANNA', 'CLARA', 'DAVID' ]
```

> **Tipp:** Zuerst **filtern**, dann **umformen**. So arbeitet `map()` mit weniger Elementen, und jeder Schritt steht in einer eigenen Zeile.

---

## 9. Ausblick: Array-Funktionen in React

In React werden Listen mit `map()` angezeigt. Jedes Element braucht ein eindeutiges **`key`**-Prop:

```tsx
interface StudentListProps {
  students: Student[];
}

export function StudentList({ students }: StudentListProps): JSX.Element {
  const presentStudents: Student[] = students.filter((s: Student): boolean => s.isPresent);

  return (
    <ul>
      {presentStudents.map((s: Student): JSX.Element => (
        <li key={s.id}>
          {s.name} – Note {s.grade}
        </li>
      ))}
    </ul>
  );
}
```

Und State-Arrays werden mit `map()` und `filter()` **geändert**, ohne das Original zu verändern:

```ts
setStudents((prev: Student[]): Student[] => prev.filter((s: Student): boolean => s.id !== id));   // entfernen
setStudents((prev: Student[]): Student[] =>
  prev.map((s: Student): Student => (s.id === id ? { ...s, isPresent: true } : s)));             // ändern
```

---

## 10. Häufige Fehler

| ❌ Fehler | Folge | ✅ Lösung |
|----------|-------|----------|
| `map((s) => { s.name; })` | `return` fehlt, Ergebnis `[undefined, …]`; mit Rückgabetyp: `A function whose declared type is neither 'undefined', 'void', nor 'any' must return a value.` | `map((s: Student): string => s.name)` |
| `=> { name: s.name }` (Objekt in Kurzform) | wird als Funktionsblock gelesen | `=> ({ name: s.name })` |
| Ergebnis von `forEach()` verwenden | `Type 'void' is not assignable to type 'number[]'.` | `map()` verwenden |
| `find()`-Ergebnis ohne Prüfung | `Type 'Student \| undefined' is not assignable to type 'Student'.` | `!== undefined`, `?.`, `??` |
| `filter()` statt `find()` für ein Element | man bekommt ein Array, `result.name` geht nicht | `find()` oder `result[0]` |
| `find()` statt `filter()` für mehrere | nur das erste Element | `filter()` |
| `filter()`/`some()`-Callback liefert keinen `boolean` | Fehler, wenn Rückgabetyp angegeben (`Type 'number' is not assignable to type 'boolean'.`) | Bedingung schreiben: `s.price > 0` |
| `filter()` erwartet, dass das Original kleiner wird | Original bleibt gleich | Ergebnis in neuer Variable speichern |
| Index beginnt bei 0 vergessen | „0. Anna“ | `index + 1` |

> **Tipp:** Schreib beim Callback **immer den Rückgabetyp** dazu (`: string`, `: boolean`). Dann findet TypeScript die meisten dieser Fehler sofort.

---

## 11. Spickzettel

```ts
const numbers: number[] = [1, 2, 3, 4, 5];

numbers.forEach((n: number): void => console.log(n));                 // gibt 1 … 5 aus, liefert undefined
const tenfold: number[]      = numbers.map((n: number): number => n * 10);        // [10, 20, 30, 40, 50]
const big: number[]          = numbers.filter((n: number): boolean => n > 2);     // [3, 4, 5]
const firstBig: number | undefined = numbers.find((n: number): boolean => n > 2); // 3
const hasBig: boolean        = numbers.some((n: number): boolean => n > 2);       // true

// Verkettung
const result: string[] = numbers
  .filter((n: number): boolean => n % 2 === 0)
  .map((n: number): string => `#${n}`);                               // ['#2', '#4']

// find() sicher verwenden
const name: string = students.find((s: Student): boolean => s.id === 3)?.name ?? 'unbekannt';
```

---

## Hilfreiche Links

- MDN – Array: [developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Array](https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Array)
- TypeScript Playground: [typescriptlang.org/play](https://www.typescriptlang.org/play)
- React – Rendering Lists: [react.dev/learn/rendering-lists](https://react.dev/learn/rendering-lists)
