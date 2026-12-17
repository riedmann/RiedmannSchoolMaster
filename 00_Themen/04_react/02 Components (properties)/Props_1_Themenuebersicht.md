# Sprint – React Komponenten mit Props – Themenübersicht und Kompetenzen

> **Sprint:** Eigene Komponenten mit typisierten Props
> **Unterlagen:** `Props_2_Lernunterlagen.md` (Input und Theorie) · `Props_3_Aufgaben.md` (Aufgaben, Abnahme, Bewertung)
> **Voraussetzung:** JSX-Grundlagen, TypeScript-Grundlagen (Typen, Interfaces), `useState`
> **Nicht Teil dieses Sprints:** Array-Funktionen (`map()`, `filter()` …) und Listen von Komponenten, diese folgen später
> **Version:** React 19, TypeScript
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** (Komponenten, Props, Interfaces) auf **Englisch**, Code **explizit typisiert**

---

## Themen

### Komponenten

* Was ist eine Komponente? Aufbau einer Funktionskomponente
* Namensregeln (PascalCase), eine Komponente pro Datei, `export` und `import`
* Komponente aufrufen (verwenden) in JSX

### Props

* Was sind Props? Daten von der Eltern- an die Kindkomponente
* Props mit TypeScript typisieren: `interface …Props`
* **Pflichtfelder** und **optionale Felder** (`?`)
* **Standardwerte** (Default-Werte) beim Destructuring
* Union-Typen für erlaubte Werte (`'primary' | 'secondary'`)
* Werte übergeben: Strings, Zahlen, Booleans, Ausdrücke (`{ }`)
* `children`: Inhalt zwischen öffnendem und schließendem Tag
* Funktionen als Props (Callbacks): Kind meldet etwas an die Eltern
* Props sind **schreibgeschützt** (read-only)
* Typische TypeScript-Fehlermeldungen beim Aufruf verstehen

**Alle Konstrukte müssen in Deinem Code vorkommen.**

---

## Kompetenzen

Am Ende des Sprints kannst Du …

### Wissen

- [ ] … erklären, was eine **Komponente** und was **Props** sind.
- [ ] … die Namensregeln für Komponenten und Props-Interfaces nennen.
- [ ] … die Schreibweise für **Pflichtfelder**, **optionale Felder** und **Standardwerte** wiedergeben.

### Verstehen

- [ ] … erklären, in welche **Richtung** Props fließen und warum ein Kind seine Props nicht ändern darf.
- [ ] … den Unterschied zwischen `name="Anna"` und `age={17}` beim Aufruf erklären.
- [ ] … erklären, welchen Wert ein optionales Prop **ohne** Standardwert hat, wenn es nicht übergeben wird.
- [ ] … erklären, wie ein Kind über eine **Callback-Funktion** Daten an die Eltern zurückgibt.
- [ ] … TypeScript-Fehlermeldungen bei falschem Aufruf lesen und die Ursache benennen.

### Anwenden

- [ ] … eine Komponente mit einem **Props-Interface** schreiben und in einer anderen Komponente **aufrufen**.
- [ ] … Pflichtfelder, optionale Felder und Standardwerte sinnvoll einsetzen.
- [ ] … mit **Union-Typen** die erlaubten Werte eines Props einschränken.
- [ ] … `children` verwenden, um Inhalte in eine Komponente zu verschachteln.
- [ ] … State in der Elternkomponente halten und über eine **Callback-Prop** ändern.

### Bewerten

- [ ] … entscheiden, ob ein Prop **Pflicht**, **optional** oder **optional mit Standardwert** sein sollte.
- [ ] … eine große Komponente sinnvoll in kleinere, **wiederverwendbare** Komponenten aufteilen.

---

## Ablauf des Sprints

| Phase | Inhalt | Unterlage |
|-------|--------|-----------|
| 1 | Komponenten: Aufbau, Dateien, Aufruf | Lernunterlagen, Kap. 1 |
| 2 | Props typisieren, Pflichtfelder | Lernunterlagen, Kap. 2.1–2.3 |
| 3 | Optionale Props und Standardwerte | Lernunterlagen, Kap. 2.4–2.6 |
| 4 | Aufruf: Werte übergeben, Fehlermeldungen | Lernunterlagen, Kap. 3 |
| 5 | `children` und Callback-Props | Lernunterlagen, Kap. 4–5 |
| 6 | Theorie und Code lesen | Aufgaben 1 und 2 |
| 7 | Fehler finden | Aufgabe 3 |
| 8 | Eigene Komponenten bauen | Aufgaben 4 und 5 |
| 9 | Komponentenbibliothek (eigenes Thema) | Aufgabe 6 |
| 10 | Abgabe und Präsentation | Aufgaben, Abgabe |
