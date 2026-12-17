# Sprint – TypeScript Array-Funktionen – Aufgaben

> **Siehe auch:** `Arrays_1_Themenuebersicht.md` (Kompetenzen) · `Arrays_2_Lernunterlagen.md` (Theorie)
> **Konvention:** Antworten auf Deutsch, alle **Bezeichner** (Variablen, Interfaces, Funktionen) auf **Englisch**
> **TypeScript:** Jede Variable hat einen Typ, jeder Callback hat typisierte Parameter **und** einen Rückgabetyp. Kein `any`.
> **Regel:** In den Aufgaben 5–7 sind `for`-, `while`- und `for…of`-Schleifen **nicht erlaubt**.

---

## Übersicht

| Nr. | Aufgabe | Art | Punkte |
|-----|---------|-----|--------|
| 1 | Theoriefragen | schriftlich | 10 |
| 2 | Code lesen: Was kommt heraus? | schriftlich | 16 |
| 3 | Fehler finden | schriftlich + Code | 12 |
| 4 | Die richtige Funktion wählen | schriftlich | 8 |
| 5 | Grundübungen mit Zahlen und Strings | Code | 12 |
| 6 | Filmdatenbank | Code | 24 |
| 7 | Eigenes Datenset | Code + Präsentation | 18 |
| **Summe** | | | **100** |
| Bonus | `map()` und `filter()` selbst bauen | Code | +10 |

---

## Aufgabe 1 – Theoriefragen (10 Punkte)

Beantworte die Fragen in eigenen Worten (jeweils 1–3 Sätze).

1. Was ist eine **Callback-Funktion**? Erkläre es am Beispiel von `filter()`. *(1 P)*
2. Welche **zwei** Parameter bekommt der Callback meistens? Mit welchem Wert beginnt der zweite? *(1 P)*
3. Gib für jede der fünf Funktionen den **Rückgabetyp** an, wenn sie auf ein `Student[]` angewendet wird. *(2 P)*
4. Was ist der Unterschied zwischen `forEach()` und `map()`? *(1 P)*
5. Was ist der Unterschied zwischen `filter()` und `find()`? Was liefern beide, wenn **kein** Element passt? *(2 P)*
6. Wann liefert `some()` den Wert `false`? Was liefert `some()` bei einem leeren Array? *(1 P)*
7. Warum muss man bei `=> ({ name: s.name })` runde Klammern um das Objekt schreiben? *(1 P)*
8. Nenne **drei** Möglichkeiten, das Ergebnis von `find()` sicher zu verwenden. *(1 P)*

---

## Aufgabe 2 – Code lesen: Was kommt heraus? (16 Punkte)

Gegeben sind diese Daten:

```ts
interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  inStock: boolean;
}

const products: Product[] = [
  { id: 1, title: 'Laptop',   price: 899, category: 'tech',   inStock: true },
  { id: 2, title: 'Mouse',    price: 25,  category: 'tech',   inStock: false },
  { id: 3, title: 'Desk',     price: 249, category: 'office', inStock: true },
  { id: 4, title: 'Lamp',     price: 39,  category: 'office', inStock: true },
  { id: 5, title: 'Keyboard', price: 79,  category: 'tech',   inStock: true },
];
```

Gib für jede Zeile den **Wert** von `a` bis `h` an. Beantworte die Fragen **ohne** den Code auszuführen; danach darfst Du ihn ausführen und vergleichen. *(je 2 P)*

```ts
const a: string[] = products
  .filter((p: Product): boolean => p.price < 100)
  .map((p: Product): string => p.title);

const b: Product | undefined = products.find((p: Product): boolean => p.category === 'office');
// Gib b?.title an

const c: boolean = products.some((p: Product): boolean => p.price > 1000);

const d: number[] = products
  .filter((p: Product): boolean => p.inStock)
  .map((p: Product): number => p.id);

const e: Product | undefined = products.find((p: Product): boolean => p.price > 2000);
// Gib e?.title ?? 'keins' an

let f: number = 0;
products.forEach((p: Product): void => {
  if (p.category === 'tech') f++;
});

const g: number[] = [3, 8, 1, 6].map((n: number, i: number): number => n * i);

const h: boolean = products
  .filter((p: Product): boolean => p.category === 'tech')
  .some((p: Product): boolean => !p.inStock);
```

---

## Aufgabe 3 – Fehler finden (12 Punkte)

Jedes Code-Stück enthält **einen** Fehler. Beschreibe den Fehler (bei TypeScript-Fehlern: was meldet der Compiler sinngemäß?) und schreibe den **korrigierten** Code. *(je 2 P)*

### 3.1

```ts
const titles: string[] = products.map((p: Product): string => {
  p.title;
});
```

### 3.2

```ts
const prices: number[] = products.forEach((p: Product): number => p.price);
```

### 3.3

```ts
const desk: Product = products.find((p: Product): boolean => p.title === 'Desk');
console.log(desk.price);
```

### 3.4

```ts
const cheap: Product = products.filter((p: Product): boolean => p.price < 30);
console.log(cheap.title);
```

### 3.5

```ts
interface PriceLabel {
  title: string;
  label: string;
}

const priceLabels: PriceLabel[] = products.map((p: Product): PriceLabel => {
  title: p.title,
  label: `${p.price} €`
});
```

### 3.6

```ts
// Ziel: Mouse aus der Liste entfernen
products.filter((p: Product): boolean => p.id !== 2);
console.log(products.length);   // erwartet: 4
```

---

## Aufgabe 4 – Die richtige Funktion wählen (8 Punkte)

Welche Funktion (oder Kombination) verwendest Du? Gib die Funktion an **und** schreibe die Codezeile mit Typen. Verwende die Daten aus Aufgabe 2. *(je 1 P)*

1. Alle Produkte in der Konsole ausgeben: `Laptop: 899 €`
2. Gibt es ein Produkt, das nicht auf Lager ist?
3. Das Produkt mit der `id` 4
4. Alle Produkte der Kategorie `office`
5. Eine Liste aller Preise inklusive 20 % MwSt.
6. Ein neues Array, in dem der Preis der Lampe auf 35 geändert ist (Original unverändert)
7. Die Titel aller Produkte unter 100 €, die auf Lager sind
8. Gibt es **kein** Produkt über 1000 €? (Ergebnis `true`, wenn keines teurer ist)

---

## Aufgabe 5 – Grundübungen mit Zahlen und Strings (12 Punkte)

```ts
const temperatures: number[] = [12, -3, 25, 18, -7, 30, 8, 0];
const words: string[] = ['react', 'typescript', 'map', 'filter', 'vite', 'component'];
```

Schreibe jeweils **eine** Anweisung (eine Kette ist erlaubt). *(je 1 P)*

**Zahlen**
1. Alle Temperaturen ausgeben: `Tag 1: 12 °C`, `Tag 2: -3 °C` …
2. Alle Temperaturen in Fahrenheit (`c * 9 / 5 + 32`)
3. Nur die Minusgrade
4. Die erste Temperatur über 20 °C
5. Gibt es einen Tag mit genau 0 °C?
6. Die Anzahl der Tage über 10 °C (Tipp: `.length`)

**Strings**

7. Alle Wörter in Großbuchstaben
8. Nur Wörter mit mehr als 5 Buchstaben
9. Die Länge jedes Wortes (`number[]`)
10. Das erste Wort, das mit `'f'` beginnt (`startsWith`)
11. Enthält die Liste ein Wort mit mehr als 9 Buchstaben?
12. Alle Wörter mit weniger als 6 Buchstaben, als `'#react'`, `'#map'` … (Kette)

---

## Aufgabe 6 – Filmdatenbank (24 Punkte)

```ts
type Genre = 'action' | 'comedy' | 'drama' | 'scifi' | 'animation';

interface Movie {
  id: number;
  title: string;
  year: number;
  genre: Genre;
  rating: number;        // 0.0 bis 10.0
  durationMinutes: number;
  isWatched: boolean;
}

const movies: Movie[] = [
  { id: 1, title: 'Inception',           year: 2010, genre: 'scifi',     rating: 8.8, durationMinutes: 148, isWatched: true },
  { id: 2, title: 'The Grand Budapest Hotel', year: 2014, genre: 'comedy', rating: 8.1, durationMinutes: 99, isWatched: false },
  { id: 3, title: 'Interstellar',        year: 2014, genre: 'scifi',     rating: 8.7, durationMinutes: 169, isWatched: true },
  { id: 4, title: 'Coco',                year: 2017, genre: 'animation', rating: 8.4, durationMinutes: 105, isWatched: false },
  { id: 5, title: 'Mad Max: Fury Road',  year: 2015, genre: 'action',    rating: 8.1, durationMinutes: 120, isWatched: true },
  { id: 6, title: 'Whiplash',            year: 2014, genre: 'drama',     rating: 8.5, durationMinutes: 107, isWatched: false },
  { id: 7, title: 'Dune',                year: 2021, genre: 'scifi',     rating: 8.0, durationMinutes: 155, isWatched: false },
  { id: 8, title: 'Inside Out',          year: 2015, genre: 'animation', rating: 8.1, durationMinutes: 95,  isWatched: true },
];
```

Schreibe für jede Teilaufgabe eine **Funktion** mit typisierten Parametern und Rückgabetyp.

| Nr. | Funktion | Beschreibung | Punkte |
|-----|----------|--------------|--------|
| 6.1 | `printMovies(movies: Movie[]): void` | Gibt jeden Film aus: `1. Inception (2010) ★ 8.8` | 2 |
| 6.2 | `getTitles(movies: Movie[]): string[]` | Alle Titel | 2 |
| 6.3 | `getByGenre(movies: Movie[], genre: Genre): Movie[]` | Alle Filme eines Genres | 2 |
| 6.4 | `findById(movies: Movie[], id: number): Movie \| undefined` | Ein Film per `id` | 2 |
| 6.5 | `getTitleOrDefault(movies: Movie[], id: number): string` | Titel per `id`, sonst `'Film nicht gefunden'` | 2 |
| 6.6 | `hasMovieFromYear(movies: Movie[], year: number): boolean` | Gibt es einen Film aus diesem Jahr? | 2 |
| 6.7 | `getWatchlist(movies: Movie[]): string[]` | Titel aller **nicht** gesehenen Filme mit Rating ≥ 8.3 | 3 |
| 6.8 | `getDurationLabels(movies: Movie[]): string[]` | `'Inception: 2 h 28 min'` (`Math.floor`, `%`) | 3 |
| 6.9 | `markAsWatched(movies: Movie[], id: number): Movie[]` | **Neues** Array, Film mit `id` hat `isWatched: true` | 3 |
| 6.10 | `getTotalWatchedMinutes(movies: Movie[]): number` | Summe der Minuten aller gesehenen Filme (`filter` + `forEach`) | 3 |

**Testausgaben:** Rufe jede Funktion mindestens einmal auf und gib das Ergebnis mit `console.log` aus. Prüfe bei 6.9, dass das **Original unverändert** bleibt.

---

## Aufgabe 7 – Eigenes Datenset (18 Punkte)

Erstelle ein eigenes Interface und ein Array mit **mindestens 8 Objekten** zu einem eigenen Thema (z. B. Fußballspieler, Pokémon, Rezepte, Spiele, Schulfächer).

**Pflicht-Konstrukte** (alle müssen vorkommen):

| Konstrukt | Punkte |
|-----------|--------|
| Interface mit mindestens 5 Eigenschaften (`string`, `number`, `boolean`, ein Union-Typ) | 2 |
| `forEach()` mit Index-Parameter | 2 |
| `map()`, das Objekte in einen **anderen** Typ umformt (eigenes Interface) | 3 |
| `filter()` mit einer Bedingung aus **zwei** Teilen (`&&` oder `\|\|`) | 2 |
| `find()` mit korrekter Behandlung von `undefined` | 2 |
| `some()` | 2 |
| Eine Kette aus mindestens **drei** Funktionen | 3 |
| Präsentation (3 Minuten): Warum welche Funktion? | 2 |

---

## Bonus – `map()` und `filter()` selbst bauen (+10 Punkte)

Schreibe eigene, **generische** Versionen mit einer `for`-Schleife (hier erlaubt):

```ts
function myMap<T, U>(array: T[], callback: (element: T, index: number) => U): U[] { … }
function myFilter<T>(array: T[], callback: (element: T, index: number) => boolean): T[] { … }
function myFind<T>(array: T[], callback: (element: T, index: number) => boolean): T | undefined { … }
```

- [ ] Alle drei Funktionen arbeiten korrekt und verändern das Original **nicht**. *(6 P)*
- [ ] Teste sie mit den Daten aus Aufgabe 6 und vergleiche die Ergebnisse mit den eingebauten Funktionen. *(2 P)*
- [ ] Erkläre schriftlich, was `<T, U>` bedeutet. *(2 P)*

---

## Abnahme (Checkliste vor der Abgabe)

- [ ] `npx tsc --noEmit` läuft ohne Fehler.
- [ ] Jeder Callback hat typisierte Parameter **und** einen Rückgabetyp.
- [ ] Kein `any`.
- [ ] In Aufgaben 5–7 keine `for`-/`while`-Schleifen.
- [ ] `find()`-Ergebnisse werden nie ungeprüft verwendet.
- [ ] Original-Arrays werden nicht verändert (Ausnahme: Zählvariable bei `forEach()`).
- [ ] Bezeichner sind auf Englisch, Kommentare und Antworten auf Deutsch.

---

## Abgabe

- Aufgaben 1–4: als Markdown-Datei `antworten.md` im Repository
- Aufgaben 5–7 und Bonus: je eine Datei `aufgabe5.ts`, `aufgabe6.ts`, `aufgabe7.ts`, `bonus.ts`
- Link zum Repository im Kursportal abgeben

---

## Bewertung

| Punkte | Note |
|--------|------|
| 89–100 | Sehr gut (1) |
| 76–88 | Gut (2) |
| 63–75 | Befriedigend (3) |
| 50–62 | Genügend (4) |
| < 50 | Nicht genügend (5) |

**Viel Erfolg! 🎓**
