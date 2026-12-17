# Sprint – React Hooks: useState und useEffect – Themenübersicht und Kompetenzen

> **Sprint:** `useState`, `useEffect` und API-Aufrufe mit `useEffect`
> **Unterlagen:** `Hooks_2_Lernunterlagen.md` (Input und Theorie) · `Hooks_3_Aufgaben.md` (Aufgaben, Abnahme, Bewertung)
> **Voraussetzung:** Komponenten, Props und JSX, TypeScript-Grundlagen
> **Nicht Teil dieses Sprints:** Array-Funktionen (`map()`, `filter()`, `forEach()`) und Listen im State, diese folgen in einem späteren Sprint
> **Version:** React 19, TypeScript
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** (Komponenten, Variablen, Funktionen) auf **Englisch**, Code **explizit typisiert**

---

## Themen

### useState

* Warum normale Variablen nicht reichen
* Syntax und Typisierung: `useState<T>(initialValue)`
* Re-Render: was beim Setzen von State passiert
* State als Schnappschuss, Updater-Funktion `prev => …`
* Objekte unveränderlich aktualisieren (Spread `{ ...prev }`)
* Abgeleitete Werte statt zusätzlichem State
* Regeln für Hooks

### useEffect

* Was sind Seiteneffekte?
* Syntax und Typisierung
* Das **Dependency Array**: kein Array, `[]`, `[a, b]`
* Cleanup-Funktion (Timer, Event-Listener, Anfragen)
* Warum Effekte in der Entwicklung doppelt laufen (`StrictMode`)
* Wann man **keinen** Effekt braucht

### API-Aufruf über useEffect

* Grundmuster: Laden, Erfolg, Fehler
* `async`-Funktion im Effekt, `res.ok` prüfen, Antwort typisieren
* **useEffect-Parameter:** neu laden mit `[id]` oder `[query]`
* `AbortController` gegen veraltete Antworten (Race Conditions)

**Alle Konstrukte müssen in Deinem Code vorkommen.**

---

## Kompetenzen

Am Ende des Sprints kannst Du …

### Wissen

- [ ] … erklären, was **State** ist und warum eine normale Variable dafür nicht reicht.
- [ ] … die Syntax von `useState` und `useEffect` inklusive **TypeScript-Typen** wiedergeben.
- [ ] … die drei Varianten des **Dependency Arrays** nennen und sagen, wann der Effekt jeweils läuft.
- [ ] … die **Regeln für Hooks** nennen.

### Verstehen

- [ ] … erklären, was beim Aufruf einer **Setter-Funktion** passiert (Re-Render).
- [ ] … erklären, warum `setCount(count + 1)` dreimal hintereinander nur **+1** ergibt und die **Updater-Funktion** **+3**.
- [ ] … erklären, warum Objekte im State **nicht verändert**, sondern **ersetzt** werden müssen.
- [ ] … erklären, **wann** die **Cleanup-Funktion** aufgerufen wird.
- [ ] … erklären, warum die Effekt-Funktion **nicht `async`** sein darf.
- [ ] … erklären, was eine **Race Condition** bei API-Aufrufen ist und wie `AbortController` hilft.
- [ ] … für ein gegebenes Stück Code **vorhersagen**, was angezeigt und in der Konsole ausgegeben wird.

### Anwenden

- [ ] … State für Zahlen, Strings, Booleans, Objekte und `null`-fähige Werte (`T | null`) mit passendem Typ anlegen und korrekt aktualisieren.
- [ ] … Objekte im State mit Spread aktualisieren und abgeleitete Werte berechnen.
- [ ] … Effekte mit dem **richtigen Dependency Array** schreiben.
- [ ] … Timer und Event-Listener mit **Cleanup** einsetzen.
- [ ] … Daten von einer **API** laden, mit Lade- und Fehlerzustand.
- [ ] … Daten **neu laden**, wenn sich ein Parameter (z. B. eine ID) ändert, und veraltete Anfragen abbrechen.

### Bewerten

- [ ] … **Fehler** im Umgang mit Hooks erkennen und korrigieren (Mutation, fehlende Abhängigkeit, Endlosschleife, fehlender Cleanup, `async`-Effekt …).
- [ ] … entscheiden, ob ein Wert **State**, ein **abgeleiteter Wert** oder eine **normale Variable** sein sollte, und ob ein **Effekt** überhaupt nötig ist.

---

## Ablauf des Sprints

| Phase | Inhalt | Unterlage |
|-------|--------|-----------|
| 1 | Warum State? `useState`, Re-Render | Lernunterlagen, Kap. 1–2.3 |
| 2 | Schnappschuss, Updater, Objekte, abgeleitete Werte | Lernunterlagen, Kap. 2.4–2.7 |
| 3 | `useEffect`, Dependency Array | Lernunterlagen, Kap. 3.1–3.3 |
| 4 | Cleanup, StrictMode, wann kein Effekt | Lernunterlagen, Kap. 3.4–3.6 |
| 5 | API-Aufruf: Grundmuster, Parameter, Abbruch | Lernunterlagen, Kap. 4 |
| 6 | Theorie und Code lesen | Aufgaben 1 und 2 |
| 7 | Fehler finden | Aufgabe 3 |
| 8 | `useState` anwenden | Aufgabe 4 |
| 9 | `useEffect` mit Cleanup | Aufgabe 5 |
| 10 | API-Aufrufe mit Parametern | Aufgabe 6 |
| 11 | Abgabe und Präsentation | Aufgaben, Abgabe |

---

## Voraussetzungen

- React-Projekt mit Vite und TypeScript (`npm create vite@latest -- --template react-ts`)
- Test-API: [dummyjson.com](https://dummyjson.com) (frei, ohne Anmeldung)
