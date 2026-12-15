# Sprint UML – Klassendiagramm: Themenübersicht und Kompetenzen

> **Sprint:** UML-Klassendiagramm
> **Unterlagen:** `Klassendiagramm_2_Lernunterlagen.md` (Input und Theorie) · `Klassendiagramm_3_Aufgaben.md` (Aufgaben, Abnahme, Bewertung)
> **Voraussetzung:** Sprint „UML-Grundlagen und Aktivitätsdiagramm“, Grundkenntnisse in TypeScript
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** (Klassen, Attribute, Methoden, Variablen) auf **Englisch**

---

## Themen

### Bausteine

* Klasse (Name, Attribute, Methoden)
* Abstrakte Klasse
* Interface

### Sichtbarkeiten

* `+` public
* `-` private
* `#` protected

### Beziehungen

* Vererbung (**is a**)
* Realisierung (**realizes**)
* Assoziation (**has a**) mit **Multiplizitäten**

### Ergänzend

* Vom Klassendiagramm zum TypeScript-Code und zurück

---

## Kompetenzen

Am Ende des Sprints kannst Du …

### Wissen

- [ ] … erklären, **wofür** ein Klassendiagramm verwendet wird und zu welcher Gruppe von UML-Diagrammen es gehört.
- [ ] … den **Aufbau einer Klasse** im Diagramm beschreiben (Name, Attribute, Methoden in drei Abschnitten).
- [ ] … die Symbole für die Sichtbarkeiten **public (+)**, **private (-)** und **protected (#)** nennen.
- [ ] … die Darstellung von **Klasse**, **abstrakter Klasse** und **Interface** unterscheiden.
- [ ] … die drei Beziehungsarten **zeichnen**: Vererbung, Realisierung, Assoziation.
- [ ] … die **Multiplizitäten** `1`, `0..1`, `*` bzw. `0..*` und `1..*` nennen und ihre Bedeutung erklären.

### Verstehen

- [ ] … den Unterschied zwischen **Klasse**, **abstrakter Klasse** und **Interface** erklären.
- [ ] … erklären, wann ein Attribut oder eine Methode **private**, **protected** oder **public** sein sollte.
- [ ] … den Unterschied zwischen **is a** (Vererbung), **realizes** (Realisierung) und **has a** (Assoziation) erklären.
- [ ] … eine Assoziation mit Multiplizitäten **in beide Richtungen lesen** („Ein Kunde hat 0 bis viele Bestellungen, eine Bestellung gehört zu genau einem Kunden“).
- [ ] … ein vorgegebenes Klassendiagramm **lesen** und in eigenen Worten beschreiben.

### Anwenden

- [ ] … Klassen mit **Attributen**, **Methoden**, **Datentypen** und **Sichtbarkeiten** korrekt modellieren.
- [ ] … **abstrakte Klassen** und **abstrakte Methoden** korrekt kennzeichnen.
- [ ] … **Interfaces** modellieren und durch Klassen **realisieren** lassen.
- [ ] … **Assoziationen** mit passenden **Multiplizitäten** an der richtigen Seite modellieren.
- [ ] … ein Klassendiagramm in **TypeScript-Code** umsetzen (`class`, `abstract class`, `interface`, `extends`, `implements`, `public`/`private`/`protected`, Multiplizität als `Typ`, `Typ | null` oder `Typ[]`).
- [ ] … aus vorhandenem **TypeScript-Code** ein Klassendiagramm erstellen.

### Bewerten

- [ ] … **Fehler** in einem Klassendiagramm erkennen und korrigieren (falsche Pfeilrichtung, vertauschte Multiplizitäten, fehlende Sichtbarkeit …).
- [ ] … begründen, ob für eine Situation **Vererbung**, ein **Interface** oder eine **Assoziation** besser passt.

---

## Ablauf des Sprints

| Phase | Inhalt | Unterlage |
|-------|--------|-----------|
| 1 | Klassendiagramm: wozu? Aufbau einer Klasse, Sichtbarkeiten | Lernunterlagen, Kap. 1–3 |
| 2 | Klasse, abstrakte Klasse, Interface | Lernunterlagen, Kap. 4 |
| 3 | Beziehungen: is a, realizes, has a | Lernunterlagen, Kap. 5 |
| 4 | Multiplizitäten | Lernunterlagen, Kap. 6 |
| 5 | Gesamtbeispiel, häufige Fehler, Vorgehen | Lernunterlagen, Kap. 7–9 |
| 6 | Theorie und Diagramm lesen | Aufgaben 1 und 2 |
| 7 | Fehler finden | Aufgabe 3 |
| 8 | Vom Text zum Diagramm | Aufgabe 4 |
| 9 | Vom Diagramm zum Code und zurück | Aufgaben 5 und 6 |
| 10 | Abgabe und Präsentation | Aufgaben, Abgabe |

---

## Voraussetzungen

- Sprint „UML-Grundlagen und Aktivitätsdiagramm“ abgeschlossen
- TypeScript-Grundlagen (Typen, Funktionen, Arrays)
- Zugang zu [draw.io](https://app.diagrams.net) oder der VS-Code-Erweiterung „PlantUML“
