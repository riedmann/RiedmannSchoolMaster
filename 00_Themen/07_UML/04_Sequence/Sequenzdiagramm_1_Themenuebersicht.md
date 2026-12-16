# Sprint UML – Sequenzdiagramm: Themenübersicht und Kompetenzen

> **Sprint:** UML-Sequenzdiagramm
> **Unterlagen:** `Sequenzdiagramm_2_Lernunterlagen.md` (Input und Theorie) · `Sequenzdiagramm_3_Aufgaben.md` (Aufgaben, Abnahme, Bewertung)
> **Voraussetzung:** Sprints „Aktivitätsdiagramm“ und „Klassendiagramm“, Grundkenntnisse in TypeScript
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** (Klassen, Objekte, Methoden, Variablen) auf **Englisch**

---

## Themen

### Grundlagen

* Wozu dient ein Sequenzdiagramm? (Zusammenspiel von Objekten über die Zeit)
* Einordnung in UML (Verhaltensdiagramm, Interaktionsdiagramm)
* Abgrenzung zu Aktivitäts- und Klassendiagramm

### Elemente

* Lebenslinie (Objekt `name: Class`, Akteur)
* Aktivierungsbalken
* Synchrone Nachricht
* Antwortnachricht
* Asynchrone Nachricht
* Selbstaufruf
* Objekterzeugung und Objektzerstörung

### Kombinierte Fragmente

* `alt` (Alternative, wenn/sonst)
* `opt` (optionaler Teil)
* `loop` (Schleife)

### Ergänzend

* Vom Sequenzdiagramm zum TypeScript-Code und zurück
* Zusammenhang mit dem Klassendiagramm

---

## Kompetenzen

Am Ende des Sprints kannst Du …

### Wissen

- [ ] … erklären, **wofür** ein Sequenzdiagramm verwendet wird und welche Frage es beantwortet.
- [ ] … das Sequenzdiagramm in die **UML-Diagrammarten** einordnen.
- [ ] … alle **Elemente** benennen und zeichnen: Lebenslinie, Akteur, Aktivierungsbalken, synchrone, asynchrone und Antwortnachricht, Selbstaufruf, Erzeugung, Zerstörung.
- [ ] … die kombinierten Fragmente **`alt`**, **`opt`** und **`loop`** benennen und zeichnen.

### Verstehen

- [ ] … erklären, dass die **Zeit von oben nach unten** verläuft und die Reihenfolge der Nachrichten wichtig ist.
- [ ] … den Unterschied zwischen **synchroner** und **asynchroner** Nachricht erklären.
- [ ] … erklären, dass jede Nachricht einem **Methodenaufruf** beim Empfänger entspricht.
- [ ] … den Unterschied zwischen `alt`, `opt` und `loop` erklären.
- [ ] … ein vorgegebenes Sequenzdiagramm **lesen** und den Ablauf in eigenen Worten beschreiben.

### Anwenden

- [ ] … aus einer **Textbeschreibung** ein korrektes Sequenzdiagramm erstellen.
- [ ] … Nachrichten korrekt **beschriften** (`methodName(arguments)`, Rückgabewert an der Antwort).
- [ ] … Bedingungen und Wiederholungen mit **Fragmenten und Guards** modellieren.
- [ ] … ein Sequenzdiagramm in **TypeScript-Code** umsetzen.
- [ ] … aus vorhandenem **TypeScript-Code** ein Sequenzdiagramm erstellen.
- [ ] … einen Ablauf Deiner **React-App** (z. B. Daten laden mit `useEffect`) als Sequenzdiagramm darstellen.

### Bewerten

- [ ] … **Fehler** in einem Sequenzdiagramm erkennen und korrigieren (falsche Pfeilart, falsche Reihenfolge, fehlender Guard …).
- [ ] … prüfen, ob ein Sequenzdiagramm zum **Klassendiagramm** passt (gibt es die aufgerufenen Methoden?).

---

## Ablauf des Sprints

| Phase | Inhalt | Unterlage |
|-------|--------|-----------|
| 1 | Wozu Sequenzdiagramme? Lebenslinien und Nachrichten | Lernunterlagen, Kap. 1–3 |
| 2 | Aktivierung, Selbstaufruf, Erzeugung, Zerstörung | Lernunterlagen, Kap. 4–5 |
| 3 | Kombinierte Fragmente `alt`, `opt`, `loop` | Lernunterlagen, Kap. 6 |
| 4 | Vom Diagramm zum Code, Beispiele | Lernunterlagen, Kap. 7–8 |
| 5 | Häufige Fehler, Vorgehen, Werkzeuge | Lernunterlagen, Kap. 9–11 |
| 6 | Theorie und Diagramm lesen | Aufgaben 1 und 2 |
| 7 | Fehler finden | Aufgabe 3 |
| 8 | Vom Text zum Diagramm | Aufgabe 4 |
| 9 | Vom Diagramm zum Code und zurück | Aufgaben 5 und 6 |
| 10 | Eigene React-App modellieren | Aufgabe 7 |
| 11 | Abgabe und Präsentation | Aufgaben, Abgabe |

---

## Voraussetzungen

- Sprints „Aktivitätsdiagramm“ und „Klassendiagramm“ abgeschlossen
- TypeScript-Grundlagen (Klassen, Methoden, Interfaces)
- Eigene React-App aus den vorherigen Sprints (für Aufgabe 7)
- Zugang zu [draw.io](https://app.diagrams.net) oder der VS-Code-Erweiterung „PlantUML“
