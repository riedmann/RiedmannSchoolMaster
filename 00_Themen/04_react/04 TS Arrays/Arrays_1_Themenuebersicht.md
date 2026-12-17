# Sprint – TypeScript Array-Funktionen – Themenübersicht und Kompetenzen

> **Sprint:** `forEach()`, `map()`, `filter()`, `find()`, `some()`
> **Unterlagen:** `Arrays_2_Lernunterlagen.md` (Input und Theorie) · `Arrays_3_Aufgaben.md` (Aufgaben, Abnahme, Bewertung)
> **Voraussetzung:** TypeScript-Grundlagen (Typen, Interfaces, Funktionen), Arrays und `for`-Schleifen
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** (Variablen, Interfaces, Funktionen) auf **Englisch**, Code **explizit typisiert**
> **Ausführen:** im Browser (Konsole), mit `npx tsx datei.ts` oder im [TypeScript Playground](https://www.typescriptlang.org/play)

---

## Themen

### Grundlagen

* Arrays typisieren: `number[]`, `string[]`, `Student[]`
* Arrow Functions und **Callback-Funktionen**
* Parameter des Callbacks: Element, Index
* Rückgabetypen von Callbacks
* Warum Array-Funktionen statt `for`-Schleife?

### Die fünf Funktionen

| Funktion | Frage, die sie beantwortet |
|----------|---------------------------|
| `forEach()` | „Mach etwas mit **jedem** Element.“ |
| `map()` | „Mach aus **jedem** Element ein **neues** Element.“ |
| `filter()` | „Welche Elemente **erfüllen** die Bedingung?“ |
| `find()` | „Welches ist das **erste** Element, das die Bedingung erfüllt?“ |
| `some()` | „Erfüllt **mindestens eines** die Bedingung?“ |

### Weiterführend

* Unveränderlichkeit: `map()` und `filter()` erzeugen **neue** Arrays
* `undefined` bei `find()` behandeln (`!== undefined`, `?.`, `??`)
* Funktionen **verketten** (`filter(…).map(…)`)
* Die richtige Funktion für eine Aufgabe auswählen
* Ausblick: `map()` und `filter()` in React

**Alle Konstrukte müssen in Deinem Code vorkommen.**

---

## Kompetenzen

Am Ende des Sprints kannst Du …

### Wissen

- [ ] … die fünf Funktionen nennen und für jede den **Rückgabetyp** angeben.
- [ ] … erklären, was eine **Callback-Funktion** ist.
- [ ] … die Parameter des Callbacks (Element, Index) nennen.

### Verstehen

- [ ] … erklären, warum `map()` und `filter()` das **ursprüngliche Array nicht verändern**.
- [ ] … erklären, warum `find()` den Typ `T | undefined` zurückgibt.
- [ ] … den Unterschied zwischen `filter()` und `find()` sowie zwischen `forEach()` und `map()` erklären.
- [ ] … für ein gegebenes Stück Code **vorhersagen**, welches Ergebnis entsteht.

### Anwenden

- [ ] … Arrays von Zahlen, Strings und Objekten mit den fünf Funktionen verarbeiten.
- [ ] … Callbacks **vollständig typisieren** (Parameter und Rückgabetyp).
- [ ] … das Ergebnis von `find()` sicher verwenden.
- [ ] … mehrere Funktionen zu einer **Kette** verbinden.
- [ ] … mit `map()` Objekte umformen und mit Spread **geänderte Kopien** erstellen.

### Bewerten

- [ ] … für eine Aufgabenstellung die **passende** Funktion auswählen und die Wahl begründen.
- [ ] … typische **Fehler** erkennen und korrigieren (fehlendes `return`, `forEach`-Ergebnis verwenden, `undefined` nicht geprüft …).

---

## Ablauf des Sprints

| Phase | Inhalt | Unterlage |
|-------|--------|-----------|
| 1 | Arrays typisieren, Callbacks, Arrow Functions | Lernunterlagen, Kap. 1 |
| 2 | `forEach()` | Lernunterlagen, Kap. 2 |
| 3 | `map()` | Lernunterlagen, Kap. 3 |
| 4 | `filter()` | Lernunterlagen, Kap. 4 |
| 5 | `find()` und `some()` | Lernunterlagen, Kap. 5–6 |
| 6 | Vergleich, Verkettung, Auswahl der Funktion | Lernunterlagen, Kap. 7–8 |
| 7 | Theorie und Code lesen | Aufgaben 1 und 2 |
| 8 | Fehler finden, richtige Funktion wählen | Aufgaben 3 und 4 |
| 9 | Programmieraufgaben | Aufgaben 5 und 6 |
| 10 | Eigenes Datenset, Abgabe und Präsentation | Aufgabe 7, Abgabe |
