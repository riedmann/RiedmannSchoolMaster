# Sprint UML – Use-Case-Diagramm: Aufgaben

> **Grundlage:** `UseCase_2_Lernunterlagen.md`
> **Kompetenzen:** siehe `UseCase_1_Themenuebersicht.md`
> **Bilder:** im Ordner `uc_bilder/` neben dieser Datei

**Alle Elemente und Beziehungen des Use-Case-Diagramms müssen in Deinen Diagrammen vorkommen.**

---

## Aufgabe 1 – Theorie

Beantworte die Fragen schriftlich in Deiner `README.md`.

1. Welche **drei Fragen** beantwortet ein Use-Case-Diagramm?
2. Nenne **drei Einsatzzwecke** von Use-Case-Diagrammen.
3. Warum ist „Frau Huber“ kein guter Akteur? Wie heißt der Akteur richtig?
4. Was ist der Unterschied zwischen einem **primären** und einem **sekundären** Akteur? Nenne je ein Beispiel.
5. Erkläre den Unterschied zwischen **«include»** und **«extend»**. In welche Richtung zeigt jeweils der Pfeil?
6. Was bedeutet eine **Generalisierung** zwischen zwei Akteuren?
7. Warum zeigt ein Use-Case-Diagramm **keine Reihenfolge**? Welches Diagramm verwendet man dafür?
8. Welche Felder hat eine **Use-Case-Beschreibung**?

---

## Aufgabe 2 – Diagramm lesen

![Use-Case-Diagramm: Schulbibliothek](uc_bilder/beispiel3.png)

Beantworte zum Diagramm:

1. Welche **Akteure** gibt es? Welcher davon ist ein **spezieller** Akteur?
2. Darf ein **Mitglied** den Katalog durchsuchen? Begründe.
3. Darf ein **Besucher** ein Buch ausleihen? Begründe.
4. Was passiert **immer**, wenn ein Buch ausgeliehen wird?
5. Wann wird eine **Mahngebühr** berechnet? Woran erkennst Du das?
6. Welche Anwendungsfälle könnten im System **noch fehlen**? Nenne zwei und ordne sie einem Akteur zu.

---

## Aufgabe 3 – Fehler finden

Das folgende Use-Case-Diagramm soll ein **Notensystem** für eine Schule zeigen. Es enthält **mindestens 6 Fehler**.

![Fehlerhaftes Use-Case-Diagramm: Notensystem](uc_bilder/aufgabe_fehler.png)

Zusätzliche Information: Schüler müssen sich **immer anmelden**, bevor sie Noten einsehen können. Beim Eintragen von Noten wählt die Lehrkraft **immer** zuerst eine Klasse.

1. Finde und beschreibe **alle Fehler** (Tabelle: Fehler → Warum falsch → Korrektur).
2. Zeichne das **korrigierte Diagramm**.

<details>
<summary><strong>Hinweis</strong> (erst aufklappen, wenn Du nicht weiterkommst)</summary>

Achte auf: Systemname · Position der Akteure · Linien zwischen Akteuren · Benennung der Anwendungsfälle · Linien zwischen Anwendungsfällen · include vs. extend.
</details>

---

## Aufgabe 4 – Fallbeispiel modellieren: Kinoreservierung

Lies die Beschreibung und erstelle ein **Use-Case-Diagramm**.

> Das Kino „Cineplex Dornbirn“ möchte ein Online-Reservierungssystem. **Besucher** können das Kinoprogramm ansehen und Filmdetails aufrufen. Um Tickets zu reservieren, müssen sie sich **registrieren**. Registrierte **Kunden** können Tickets reservieren und Reservierungen stornieren. Bei jeder Reservierung wählt der Kunde **immer** einen Sitzplatz. Wer möchte, kann die Tickets direkt online **bezahlen**; die Zahlung wird über einen externen **Zahlungsanbieter** abgewickelt. Besitzt der Kunde eine Kundenkarte, kann er zusätzlich **Bonuspunkte einlösen**. **Mitarbeiter** pflegen das Kinoprogramm und können Vorstellungen absagen. Bei einer Absage erhalten betroffene Kunden eine Benachrichtigung über einen externen **E-Mail-Dienst**.

**Anforderungen:**
- Systemgrenze mit Namen
- Alle Akteure (inkl. sekundärer Akteure)
- Mindestens **ein «include»**, **ein «extend»** (mit Bedingung) und **eine Generalisierung**
- Schreibe zusätzlich eine **Use-Case-Beschreibung** für „Ticket reservieren“

---

## Aufgabe 5 – Use-Case-Diagramm zu Deiner React-App

1. Erstelle ein **Use-Case-Diagramm** Deiner eigenen React-App aus den bisherigen Sprints.
   - Welche Akteure nutzen Deine App? (z. B. Besucher, angemeldeter Benutzer, externe API als sekundärer Akteur)
   - Welche Ziele können sie erreichen?
2. Schreibe für **zwei** Anwendungsfälle eine **Use-Case-Beschreibung**.
3. Zeichne zu **einem** dieser Anwendungsfälle ein **Aktivitätsdiagramm** (oder verwende eines aus dem Aktivitätsdiagramm-Sprint und zeige, zu welchem Anwendungsfall es gehört).
4. Gib in der README an, welche **Seiten oder Komponenten** Deiner App welchen Anwendungsfall umsetzen.

> Falls Deine App keine sinnvolle Stelle für «extend» oder Generalisierung hat, darfst Du eine **geplante Erweiterung** einzeichnen (z. B. „Favoriten speichern“ für angemeldete Benutzer). Markiere sie in der README als geplant.

---

## Mindestanforderungen (Abnahme)

- [ ] Theoriefragen aus **Aufgabe 1** beantwortet
- [ ] **Aufgabe 2:** Fragen zum Diagramm beantwortet
- [ ] **Aufgabe 3:** Fehlertabelle und korrigiertes Diagramm
- [ ] **Aufgabe 4:** Use-Case-Diagramm Kinoreservierung und Use-Case-Beschreibung „Ticket reservieren“
- [ ] **Aufgabe 5:** Use-Case-Diagramm der eigenen App, zwei Use-Case-Beschreibungen, ein zugehöriges Aktivitätsdiagramm
- [ ] In Deinen Diagrammen (Aufgabe 4 und 5) kommen **alle** folgenden Elemente mindestens einmal vor:
  - [ ] Systemgrenze mit Namen
  - [ ] Primärer und sekundärer Akteur
  - [ ] Anwendungsfälle, benannt als **Verb + Objekt**
  - [ ] Assoziation
  - [ ] «include» mit richtiger Pfeilrichtung
  - [ ] «extend» mit Bedingung und richtiger Pfeilrichtung
  - [ ] Generalisierung
- [ ] Keine Fehler aus der Fehlertabelle der Lernunterlagen (Kap. 9)

---

## Bonus (für Schnelle)

- **Generalisierung zwischen Anwendungsfällen** einsetzen (z. B. „Bezahlen“ → „Mit Karte bezahlen“, „Mit PayPal bezahlen“)
- **Erweiterungspunkt** im Basis-Anwendungsfall angeben
- Für **alle** Anwendungsfälle Deiner App eine Use-Case-Beschreibung schreiben und daraus **Testfälle** ableiten (je Anwendungsfall: ein Normalfall, ein Fehlerfall)
- **Peer-Review:** das Diagramm einer Mitschülerin oder eines Mitschülers mit der Fehlertabelle prüfen und Feedback geben

---

## Abgabe

1. Alle Diagramme als **PNG oder PDF** und als **Quelldatei** (`.drawio` oder `.puml`) im Git-Repository, Ordner `docs/uml/`
2. `README.md` mit:
   - Antworten zu Aufgabe 1 und 2
   - Fehlertabelle zu Aufgabe 3
   - Jedes Diagramm eingebunden
   - Use-Case-Beschreibungen als Tabellen
   - Zuordnung **Anwendungsfall → Seite/Komponente** Deiner App
3. Kurze Präsentation (ca. 5 Min.): Use-Case-Diagramm Deiner App erklären und einen Anwendungsfall bis zum Aktivitätsdiagramm verfolgen

---

## Bewertung

| Kriterium | Gewichtung |
|-----------|-----------|
| Elemente und Beziehungen **korrekt** verwendet (Akteure außen, Benennung, Pfeilrichtungen) | 30 % |
| Diagramme vollständig und sinnvoll (Fallbeispiel und eigene App) | 25 % |
| Use-Case-Beschreibungen und Verbindung zum Aktivitätsdiagramm | 15 % |
| Theorie und Diagramm lesen (Aufgaben 1 und 2) | 10 % |
| Fehleranalyse (Aufgabe 3) | 10 % |
| Lesbarkeit und Präsentation | 10 % |
