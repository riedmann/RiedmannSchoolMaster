# Sprint UML – Lernunterlagen

> **Inhalt:** Input und Theorie zu UML und zum Aktivitätsdiagramm
> **Siehe auch:** `UML_1_Themenuebersicht.md` (Kompetenzen) · `UML_3_Aufgaben.md` (Aufgaben)

---

## Inhaltsverzeichnis

1. [Was ist UML?](#1-was-ist-uml)
2. [Wozu UML?](#2-wozu-uml)
3. [Diagrammarten im Überblick](#3-diagrammarten-im-überblick)
4. [Das Aktivitätsdiagramm](#4-das-aktivitätsdiagramm)
5. [Beispiele](#5-beispiele)
6. [Werkzeuge](#6-werkzeuge)
7. [Zusammenfassung](#7-zusammenfassung)

---

## 1. Was ist UML?

**UML** steht für **Unified Modeling Language**, auf Deutsch „vereinheitlichte Modellierungssprache“. Sie ist eine **grafische Sprache**, mit der man Software und Abläufe **visuell beschreibt**, unabhängig von der Programmiersprache.

| | |
|---|---|
| **Entstanden** | Mitte der 1990er-Jahre: Grady Booch, James Rumbaugh und Ivar Jacobson („die drei Amigos“) vereinten ihre Modellierungsmethoden |
| **Standardisiert** | von der **Object Management Group (OMG)**, seit 1997; aktuell UML 2.5 |
| **Umfang** | 14 Diagrammarten |
| **Ist** | eine **Sprache** mit festgelegten Symbolen und Regeln |
| **Ist nicht** | eine Programmiersprache, ein Vorgehensmodell oder ein bestimmtes Werkzeug |

> **Vergleich:** UML ist für Software, was ein **Bauplan** für ein Haus ist. Architektin, Elektriker und Bauherr lesen denselben Plan, weil die Symbole festgelegt sind.

**Warum „unified“?** Vor UML gab es Dutzende verschiedene Notationen. Jedes Team zeichnete anders, und Diagramme waren schwer austauschbar. UML hat diese Ansätze **vereinheitlicht**.

---

## 2. Wozu UML?

| Zweck | Beispiel |
|-------|----------|
| **Kommunikation** | Entwickler, Kunden und Projektleitung reden über dasselbe Bild statt über Code |
| **Planung** | Abläufe und Strukturen durchdenken, **bevor** programmiert wird, und Fehler früh finden |
| **Dokumentation** | Neue Teammitglieder verstehen ein bestehendes System schneller |
| **Analyse** | Unklare Anforderungen sichtbar machen („Was passiert eigentlich, wenn …?“) |
| **Codegenerierung** | Manche Werkzeuge erzeugen aus Klassendiagrammen Code-Gerüste |

**Grenzen von UML:**
- Diagramme **veralten**, wenn sie nicht zusammen mit dem Code gepflegt werden.
- Zu viel Detail macht Diagramme **unübersichtlich**. Ein Diagramm soll **eine Frage beantworten**, nicht alles zeigen.
- Vollständige UML-Modelle kosten **Zeit**. In agilen Teams wird UML oft **skizzenhaft** eingesetzt (Whiteboard, schnelle Skizze).

> **Faustregel:** So viel UML wie nötig, so wenig wie möglich.

---

## 3. Diagrammarten im Überblick

UML unterscheidet zwei Hauptgruppen:

| **Strukturdiagramme** – *Wie ist das System aufgebaut?* | **Verhaltensdiagramme** – *Was passiert im System?* |
|---|---|
| Klassendiagramm | **Aktivitätsdiagramm** ⬅ dieser Sprint |
| Objektdiagramm | Anwendungsfalldiagramm (Use-Case) |
| Komponentendiagramm | Zustandsdiagramm |
| Verteilungsdiagramm | Sequenzdiagramm |
| Paketdiagramm | Kommunikationsdiagramm |
| Kompositionsstrukturdiagramm | Zeitverlaufsdiagramm |
| Profildiagramm | Interaktionsübersichtsdiagramm |

> Sequenz-, Kommunikations-, Zeitverlaufs- und Interaktionsübersichtsdiagramm werden auch als **Interaktionsdiagramme** zusammengefasst.

**Die vier wichtigsten in der Praxis:**

| Diagramm | Beantwortet die Frage … | Beispiel |
|----------|------------------------|----------|
| **Klassendiagramm** | Welche Klassen gibt es, mit welchen Attributen, Methoden und Beziehungen? | `Product`, `Cart`, `User` |
| **Anwendungsfalldiagramm** | Wer (Akteur) kann was (Anwendungsfall) mit dem System machen? | „Kunde bestellt Produkt“ |
| **Aktivitätsdiagramm** | Wie läuft ein Prozess Schritt für Schritt ab? | „Daten laden und anzeigen“ |
| **Sequenzdiagramm** | Welche Nachrichten schicken sich Objekte in welcher zeitlichen Reihenfolge? | Browser → App → API |

---

## 4. Das Aktivitätsdiagramm

### 4.1 Wozu?

Ein Aktivitätsdiagramm beschreibt einen **Ablauf Schritt für Schritt**:
- Welche **Aktionen** passieren in welcher **Reihenfolge**?
- Wo gibt es **Entscheidungen**?
- Was läuft **parallel**?
- **Wer** ist zuständig?

**Typische Einsatzgebiete:**
- Ablauf eines Anwendungsfalls („Benutzer bestellt ein Produkt“)
- Geschäftsprozesse („Urlaubsantrag genehmigen“)
- Algorithmen und Programmlogik („Daten laden und anzeigen“)

> Das Aktivitätsdiagramm ist mit dem **Flussdiagramm** (Programmablaufplan) verwandt, kann aber zusätzlich **Parallelität** und **Zuständigkeiten** darstellen.

### 4.2 Die Elemente

| Element | Symbol | Bedeutung |
|---------|--------|-----------|
| **Startknoten** | ● gefüllter Kreis | Beginn des Ablaufs, genau ein ausgehender Pfeil |
| **Aktion** | ▭ Rechteck mit abgerundeten Ecken | ein einzelner Arbeitsschritt, Beschriftung als **Verb + Objekt** („Formular absenden“) |
| **Kontrollfluss** | → Pfeil | Reihenfolge der Schritte |
| **Entscheidung** | ◇ Raute, **ein** Eingang, **mehrere** Ausgänge | Verzweigung; jeder Ausgang hat eine **Bedingung in eckigen Klammern** (Guard), z. B. `[Eingabe gültig]` |
| **Zusammenführung** | ◇ Raute, **mehrere** Eingänge, **ein** Ausgang | Alternative Pfade laufen wieder zusammen |
| **Gabelung** (Fork) | ▬ dicker Balken, ein Eingang, mehrere Ausgänge | Ab hier laufen Pfade **gleichzeitig** |
| **Vereinigung** (Join) | ▬ dicker Balken, mehrere Eingänge, ein Ausgang | Wartet, bis **alle** parallelen Pfade fertig sind |
| **Aktivitätsende** | ◉ Kreis mit gefülltem Kreis innen | Der **gesamte** Ablauf endet |
| **Ablaufende** | ⊗ Kreis mit Kreuz | Nur **dieser eine Pfad** endet, andere laufen weiter |
| **Partition** (Swimlane) | Spalten oder Zeilen mit Überschrift | Zeigt, **wer** eine Aktion ausführt (Benutzer, App, Server …) |
| **Notiz** | ▭ Rechteck mit Eselsohr | Kommentar, gestrichelt mit einem Element verbunden |

### 4.3 Entscheidung und Zusammenführung

Eine **Entscheidung** teilt den Ablauf in **alternative** Pfade: Es wird **genau einer** genommen.

- An **jedem** Ausgang steht ein **Guard** in eckigen Klammern: `[ja]`, `[nein]`, `[Betrag > 100]`.
- Die Guards müssen sich **gegenseitig ausschließen** (nie zwei gleichzeitig wahr).
- Die Guards müssen **vollständig** sein (für jeden Fall ist einer wahr). Hilfreich: `[sonst]` bzw. `[else]`.

Eine **Zusammenführung** führt alternative Pfade wieder zu **einem** Pfad zusammen. Sie wartet **nicht**, sie lässt den einen ankommenden Pfad einfach durch.

**Schleifen** entstehen, wenn ein Pfad nach einer Entscheidung **zurück** zu einer früheren Aktion führt, z. B. „Eingabe wiederholen, solange ungültig“.

### 4.4 Gabelung und Vereinigung

Eine **Gabelung** (Fork) startet **mehrere Pfade gleichzeitig**: Es werden **alle** genommen.

Eine **Vereinigung** (Join) **wartet**, bis **alle** eingehenden Pfade angekommen sind, und erst dann geht es weiter.

**Beispiel aus dem Alltag:** Beim Frühstück wird gleichzeitig Kaffee gekocht und Brot getoastet. Erst wenn **beides** fertig ist, wird gefrühstückt.

> **Merksatz:** **Raute = entweder/oder** · **Balken = sowohl/als auch**

### 4.5 Aktivitätsende vs. Ablaufende

| | Aktivitätsende ◉ | Ablaufende ⊗ |
|---|---|---|
| Was endet? | der **gesamte** Ablauf, auch alle parallelen Pfade | nur **dieser eine** Pfad |
| Typischer Einsatz | normales Ende des Prozesses | ein paralleler Nebenpfad ist fertig, der Rest läuft weiter |

### 4.6 Partitionen (Swimlanes)

Partitionen teilen das Diagramm in **Bahnen** (wie Schwimmbahnen) auf. Jede Bahn steht für einen **Verantwortlichen**: eine Person, eine Rolle, ein System.

Eine Aktion wird in die Bahn gezeichnet, die sie **ausführt**. Ein Pfeil, der die Bahn wechselt, zeigt eine **Übergabe** (z. B. die App schickt eine Anfrage an den Server).

### 4.7 Regeln und häufige Fehler

| ✅ Richtig | ❌ Häufiger Fehler |
|-----------|-------------------|
| Jede Entscheidung hat **Guards** an allen Ausgängen | Pfeile aus einer Raute ohne Bedingung |
| Guards schließen sich **gegenseitig aus** und decken alle Fälle ab | Überlappende oder lückenhafte Bedingungen (`[x > 0]` / `[x < 0]`, was ist mit 0?) |
| Alternative Pfade werden mit einer **Raute** zusammengeführt | Alternative Pfade mit einem **Balken** vereinigt → der Ablauf wartet ewig auf den nicht genommenen Pfad |
| Parallele Pfade werden mit einem **Balken** vereinigt | Parallele Pfade mit einer Raute zusammengeführt → es wird nicht gewartet |
| Aktionen sind kurz und beginnen mit einem **Verb** | „Daten“, „Fehler“ (kein Verb, kein Schritt) |
| Genau **ein** Startknoten | Mehrere Startknoten ohne Grund |
| Jeder Pfad endet irgendwo | „Hängende“ Pfade ohne Ende |

### 4.8 So erstellst Du ein Aktivitätsdiagramm

1. **Ablauf festlegen:** Welcher Prozess? Wo beginnt er, wo endet er?
2. **Schritte sammeln:** Alle Aktionen als „Verb + Objekt“ aufschreiben.
3. **Reihenfolge festlegen:** Hauptpfad („Happy Path“) zuerst zeichnen.
4. **Entscheidungen ergänzen:** Wo kann etwas anders laufen? Guards formulieren.
5. **Parallelität prüfen:** Was kann gleichzeitig passieren?
6. **Zuständigkeiten ergänzen:** Swimlanes einzeichnen.
7. **Prüfen:** Hat jede Raute Guards? Passen Raute und Balken? Endet jeder Pfad?

---

## 5. Beispiele

### Beispiel 1 – Produktliste laden

Der Ablauf eines API-Aufrufs mit `useEffect`:

```plantuml
@startuml
start
:Seite öffnen;
:Ladeanzeige einblenden;
:API-Anfrage senden;
if (Antwort erfolgreich?) then ([ja])
    :Daten im State speichern;
    :Produktliste anzeigen;
else ([nein])
    :Fehlermeldung anzeigen;
endif
:Ladeanzeige ausblenden;
stop
@enduml
```

Dieselbe Logik als Mermaid-Flussdiagramm (wird in GitHub, GitLab und VS Code direkt angezeigt; Mermaid kennt kein echtes UML-Aktivitätsdiagramm, die Formen sind daher angenähert):

```mermaid
flowchart TD
    S(( )) --> A1([Seite öffnen])
    A1 --> A2([Ladeanzeige einblenden])
    A2 --> A3([API-Anfrage senden])
    A3 --> D{ }
    D -- "[Antwort ok]" --> A4([Daten im State speichern])
    A4 --> A5([Produktliste anzeigen])
    D -- "[Fehler]" --> A6([Fehlermeldung anzeigen])
    A5 --> M{ }
    A6 --> M
    M --> A7([Ladeanzeige ausblenden])
    A7 --> E((( )))
```

**Was das Beispiel zeigt:** Startknoten, Aktionen, Entscheidung mit Guards, Zusammenführung, Aktivitätsende.

### Beispiel 2 – Bestellung mit Swimlanes und Parallelität

```plantuml
@startuml
|Benutzer|
start
:Warenkorb öffnen;
:Bestellung absenden;
|App|
:Eingaben prüfen;
if (Eingaben vollständig?) then ([ja])
    |Server|
    :Bestellung speichern;
    fork
        :Bestätigungs-E-Mail senden;
    fork again
        :Lagerbestand aktualisieren;
    end fork
    |App|
    :Bestätigungsseite anzeigen;
    stop
else ([nein])
    :Fehlerhinweise anzeigen;
    |Benutzer|
    :Eingaben korrigieren;
    stop
endif
@enduml
```

**Was das Beispiel zeigt:**
- **Swimlanes:** Benutzer, App und Server sind getrennt, man sieht sofort, wer was tut.
- **Entscheidung** mit Guards `[ja]` / `[nein]`.
- **Gabelung/Vereinigung:** E-Mail senden und Lager aktualisieren passieren gleichzeitig. Erst wenn beides erledigt ist, geht es weiter.

### Beispiel 3 – Schleife: Anmeldung mit maximal 3 Versuchen

```plantuml
@startuml
start
:Anmeldeseite öffnen;
repeat
    :Benutzername und Passwort eingeben;
    :Daten prüfen;
repeat while (Daten falsch und weniger als 3 Versuche?) is ([ja]) not ([nein])
if (Daten korrekt?) then ([ja])
    :Startseite anzeigen;
else ([nein])
    :Konto sperren;
    :Hinweis anzeigen;
endif
stop
@enduml
```

**Was das Beispiel zeigt:** Eine **Schleife** entsteht durch einen Pfad, der zu einer früheren Aktion zurückführt.

---

## 6. Werkzeuge

| Werkzeug | Art | Hinweis |
|----------|-----|---------|
| [draw.io / diagrams.net](https://app.diagrams.net) | grafisch, kostenlos, im Browser | UML-Formen links unter „Weitere Formen“ → „UML“ aktivieren; auch als VS-Code-Erweiterung |
| [PlantUML](https://plantuml.com/de/activity-diagram-beta) | textbasiert | Diagramm als Code, gut für Git; Vorschau mit der VS-Code-Erweiterung „PlantUML“ oder auf [plantuml.com](https://www.plantuml.com/plantuml) |
| Papier und Stift | Skizze | für erste Entwürfe völlig in Ordnung |

**PlantUML-Kurzreferenz für Aktivitätsdiagramme:**

| Element | PlantUML |
|---------|----------|
| Start / Aktivitätsende | `start` / `stop` |
| Ablaufende | `end` (beendet nur den aktuellen Pfad) bzw. `detach` |
| Aktion | `:Text;` |
| Entscheidung | `if (Frage?) then ([ja]) … else ([nein]) … endif` |
| Schleife | `repeat … repeat while (Bedingung?)` oder `while (Bedingung?) … endwhile` |
| Gabelung / Vereinigung | `fork … fork again … end fork` |
| Swimlane | `\|Name\|` |
| Notiz | `note right: Text` |

---

## 7. Zusammenfassung

- **UML** ist eine standardisierte grafische Sprache zur Modellierung von Software (OMG, 14 Diagrammarten).
- Sie dient der **Kommunikation, Planung und Dokumentation**, veraltet aber, wenn sie nicht gepflegt wird.
- **Strukturdiagramme** zeigen den Aufbau, **Verhaltensdiagramme** zeigen Abläufe.
- Das **Aktivitätsdiagramm** zeigt einen Ablauf mit Aktionen, Entscheidungen, Parallelität und Zuständigkeiten.
- **Raute = entweder/oder**, **Balken = sowohl/als auch**.
- Jede Entscheidung braucht **vollständige, sich ausschließende Guards**.
- Aktionen werden als **Verb + Objekt** beschriftet.

---

## Hilfreiche Links

- OMG – UML-Spezifikation: [omg.org/spec/UML](https://www.omg.org/spec/UML)
- PlantUML Aktivitätsdiagramm: [plantuml.com/de/activity-diagram-beta](https://plantuml.com/de/activity-diagram-beta)
- draw.io: [app.diagrams.net](https://app.diagrams.net)