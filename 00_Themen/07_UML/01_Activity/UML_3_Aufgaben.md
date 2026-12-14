# Sprint UML – Aufgaben

> **Grundlage:** `UML_2_Lernunterlagen.md`
> **Kompetenzen:** siehe `UML_1_Themenuebersicht.md`

**Alle Elemente des Aktivitätsdiagramms müssen in Deinen Diagrammen vorkommen.**

---

## Aufgabe 1 – Theorie

Beantworte die Fragen schriftlich in Deiner `README.md`.

1. Erkläre in 2–3 Sätzen, was UML ist und wer sie standardisiert.
2. Nenne **drei Gründe**, warum man UML einsetzt, und **eine Grenze** von UML.
3. Erkläre den Unterschied zwischen **Struktur- und Verhaltensdiagrammen**. Nenne je **zwei** Beispiele und was sie darstellen.
4. Wofür verwendet man ein **Aktivitätsdiagramm**? Worin unterscheidet es sich von einem einfachen Flussdiagramm?
5. Was ist der Unterschied zwischen **Entscheidung/Zusammenführung** (Raute) und **Gabelung/Vereinigung** (Balken)?
6. Was ist der Unterschied zwischen **Aktivitätsende** und **Ablaufende**?
7. Was ist ein **Guard**, und welche zwei Regeln müssen Guards an einer Entscheidung erfüllen?

---

## Aufgabe 2 – Aktivitätsdiagramm aus dem Alltag

Modelliere **einen** der folgenden Abläufe als Aktivitätsdiagramm:

**a) Geld am Bankomaten abheben**
- Karte einstecken, PIN eingeben
- PIN falsch → erneut eingeben; nach 3 Fehlversuchen wird die Karte eingezogen
- Betrag wählen; Guthaben zu gering → Hinweis und neuer Betrag
- Geld und Karte ausgeben

**b) Online ein Kinoticket kaufen**
- Film und Vorstellung wählen, Sitzplatz wählen (Platz schon belegt → anderen wählen)
- Bezahlen (Zahlung fehlgeschlagen → erneut versuchen oder abbrechen)
- Nach erfolgreicher Zahlung **gleichzeitig**: Ticket per E-Mail senden und Sitzplatz reservieren

**c) Morgens zur Schule kommen**
- Aufstehen; **gleichzeitig** frühstücken und Schultasche packen
- Wetter prüfen: Regen → Bus, sonst → Fahrrad
- In der Schule ankommen

**Anforderungen:** mindestens **eine Entscheidung**, **eine Schleife** oder eine **Parallelisierung**.

---

## Aufgabe 3 – Fehler finden

Das folgende Diagramm soll den Ablauf „Kontaktformular absenden“ zeigen. Es enthält **mindestens 5 Fehler**.

![Fehlerhaftes Aktivitätsdiagramm: Kontaktformular absenden](uml_bilder/aufgabe3_fehler.png)

<details>
<summary>PlantUML-Code anzeigen</summary>

```plantuml
@startuml
start
start
:Formular;
:Eingaben prüfen;
if (Eingaben gültig?) then
  :Nachricht an Server senden;
  fork
    :Bestätigung anzeigen;
  fork again
    :Formular leeren;
  end fork
else
  :Fehler;
endif
@enduml
```
</details>

Zusätzliche Information: Laut Entwurf soll bei ungültigen Eingaben der Benutzer die Eingaben **korrigieren und erneut absenden** können.

1. Finde und beschreibe **alle Fehler** (Tabelle: Fehler → Warum falsch → Korrektur).
2. Zeichne das **korrigierte Diagramm**.

<details>
<summary><strong>Hinweis</strong> (erst aufklappen, wenn Du nicht weiterkommst)</summary>

Achte auf: Anzahl der Startknoten · Beschriftung der Aktionen · Guards · Ende des Ablaufs · die zusätzliche Information zum Korrigieren.
</details>

---

## Aufgabe 4 – Aktivitätsdiagramme zu Deiner React-App

Modelliere **zwei Abläufe aus Deiner eigenen App** aus den bisherigen Sprints. Vorschläge:

| Ablauf | Sprint |
|--------|--------|
| Daten laden mit Lade- und Fehlerzustand (`useEffect`, API-Aufruf) | Sprint 1 |
| Liste filtern oder durchsuchen | Sprint 1 |
| Navigation zwischen Seiten inkl. 404-Seite | Sprint 2 |
| Von der Liste zur Detailseite, inkl. ungültiger ID | Sprint 3 |
| Element löschen über Callback-Prop | Sprint 3 |

**Anforderungen:**
- Mindestens eines der beiden Diagramme verwendet **Swimlanes** (z. B. Benutzer / App / API).
- Die Diagramme passen **zum tatsächlichen Code**. Gib in der README an, zu welchen Dateien der Ablauf gehört.

---

## Mindestanforderungen (Abnahme)

- [ ] Theoriefragen aus **Aufgabe 1** beantwortet
- [ ] **Aufgabe 2:** ein Alltagsdiagramm
- [ ] **Aufgabe 3:** Fehlertabelle und korrigiertes Diagramm
- [ ] **Aufgabe 4:** zwei Diagramme zur eigenen App
- [ ] In Deinen Diagrammen (Aufgabe 2 und 4) kommen **alle** folgenden Elemente mindestens einmal vor:
  - [ ] Startknoten und Aktivitätsende
  - [ ] Aktionen (mit Verb beschriftet) und Kontrollflüsse
  - [ ] Entscheidung mit **Guards** an allen Ausgängen
  - [ ] Zusammenführung
  - [ ] Gabelung und Vereinigung (Parallelität)
  - [ ] Partitionen / Swimlanes
- [ ] Diagramme sind lesbar (keine kreuzenden Pfeile, wo vermeidbar; sinnvolle Größe)

---

## Bonus (für Schnelle)

- **Ablaufende** (⊗) sinnvoll einsetzen, z. B. ein paralleler Pfad, der endet, ohne den ganzen Ablauf zu beenden
- Ein Diagramm **sowohl in draw.io als auch in PlantUML** erstellen und die beiden Werkzeuge in 3–4 Sätzen vergleichen
- **Ausblick:** ein einfaches **Anwendungsfalldiagramm** (Use-Case) Deiner App: Welche Akteure, welche Anwendungsfälle?
- **Peer-Review:** das Diagramm einer Mitschülerin oder eines Mitschülers mit der Fehlerliste aus den Lernunterlagen (Kap. 4.7) prüfen und Feedback geben

---

## Abgabe

1. Alle Diagramme als **PNG oder PDF** und als **Quelldatei** (`.drawio` oder `.puml`) im Git-Repository, Ordner `docs/uml/`
2. `README.md` mit:
   - Antworten zu Aufgabe 1
   - Fehlertabelle zu Aufgabe 3
   - Jedes Diagramm eingebunden, mit einem Satz: **Welchen Ablauf zeigt es?**
   - Bei den App-Diagrammen: **Datei(en) im Code**, zu denen der Ablauf gehört
3. Kurze Präsentation (ca. 5 Min.): ein Diagramm Schritt für Schritt erklären

---

## Bewertung

| Kriterium | Gewichtung |
|-----------|-----------|
| Alle Elemente vorhanden und **korrekt** verwendet (Guards, Raute vs. Balken) | 35 % |
| Diagramme bilden den Ablauf **vollständig und richtig** ab (App-Diagramme passen zum Code) | 25 % |
| Theoriefragen (Aufgabe 1) | 15 % |
| Fehleranalyse (Aufgabe 3) | 10 % |
| Lesbarkeit und Präsentation | 15 % |
