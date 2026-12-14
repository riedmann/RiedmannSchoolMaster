# Sprint UML – Use-Case-Diagramm: Lernunterlagen

> **Inhalt:** Input und Theorie zum Anwendungsfalldiagramm (Use-Case-Diagramm)
> **Siehe auch:** `UseCase_1_Themenuebersicht.md` (Kompetenzen) · `UseCase_3_Aufgaben.md` (Aufgaben)
> **Bilder:** Die Diagramme liegen im Ordner `uc_bilder/` neben dieser Datei.

---

## Inhaltsverzeichnis

1. [Was ist ein Use-Case-Diagramm?](#1-was-ist-ein-use-case-diagramm)
2. [Die Elemente im Überblick](#2-die-elemente-im-überblick)
3. [Akteure](#3-akteure)
4. [Anwendungsfälle und Systemgrenze](#4-anwendungsfälle-und-systemgrenze)
5. [Beziehungen](#5-beziehungen)
6. [Use-Case-Beschreibung](#6-use-case-beschreibung)
7. [Vom Use Case zum Aktivitätsdiagramm](#7-vom-use-case-zum-aktivitätsdiagramm)
8. [Beispiele](#8-beispiele)
9. [Häufige Fehler](#9-häufige-fehler)
10. [So erstellst Du ein Use-Case-Diagramm](#10-so-erstellst-du-ein-use-case-diagramm)
11. [Werkzeuge](#11-werkzeuge)
12. [Zusammenfassung](#12-zusammenfassung)

---

## 1. Was ist ein Use-Case-Diagramm?

Ein **Use-Case-Diagramm** (deutsch: **Anwendungsfalldiagramm**) zeigt auf einen Blick:

- **Wer** nutzt das System? → **Akteure**
- **Was** kann man mit dem System erreichen? → **Anwendungsfälle**
- **Wo** endet das System? → **Systemgrenze**

Es gehört zu den **Verhaltensdiagrammen** der UML und geht auf **Ivar Jacobson** zurück, einen der „drei Amigos“.

### Wozu?

| Zweck | Erklärung |
|-------|-----------|
| **Anforderungen erfassen** | Zu Projektbeginn festhalten, was das System können muss |
| **Systemumfang abgrenzen** | Was gehört zum System, was nicht? |
| **Mit Kunden sprechen** | Das Diagramm ist so einfach, dass auch Nicht-Techniker es verstehen |
| **Planung** | Jeder Anwendungsfall kann eine Aufgabe oder User Story im Projekt werden |
| **Testen** | Jeder Anwendungsfall ist ein Kandidat für einen Testfall |

### „Was“, nicht „Wie“

Ein Use-Case-Diagramm beschreibt **Ziele**, keine Abläufe:

- ✅ Es zeigt, **dass** ein Kunde eine Bestellung aufgeben kann.
- ❌ Es zeigt **nicht**, in welcher **Reihenfolge** die Schritte passieren, welche Buttons es gibt oder wie die Daten gespeichert werden.

Für das „Wie“ gibt es die **Use-Case-Beschreibung** (Kapitel 6) und das **Aktivitätsdiagramm** (Kapitel 7).

> **Merksatz:** Das Use-Case-Diagramm ist das **Inhaltsverzeichnis** des Systems: Es sagt, welche Kapitel es gibt, aber nicht, was darin steht.

---

## 2. Die Elemente im Überblick

| Element | Symbol | Bedeutung |
|---------|--------|-----------|
| **Akteur** | Strichmännchen mit Name darunter | Rolle, die mit dem System interagiert (Person oder externes System) |
| **Anwendungsfall** | Ellipse mit Name | Etwas, das ein Akteur mit dem System **erreichen** will |
| **Systemgrenze** | Rechteck mit Systemname oben | Alle Anwendungsfälle des Systems liegen innen, Akteure außen |
| **Assoziation** | durchgezogene Linie | Akteur ist am Anwendungsfall beteiligt |
| **«include»** | gestrichelter Pfeil mit «include» | Anwendungsfall enthält **immer** einen anderen |
| **«extend»** | gestrichelter Pfeil mit «extend» | Anwendungsfall wird **unter einer Bedingung** erweitert |
| **Generalisierung** | durchgezogener Pfeil mit **leerem Dreieck** | „ist eine spezielle Art von“ (zwischen Akteuren oder zwischen Anwendungsfällen) |

![Die Elemente des Use-Case-Diagramms](uc_bilder/elemente.png)

---

## 3. Akteure

### Ein Akteur ist eine **Rolle**, keine Person

- ✅ „Kunde“, „Lehrer“, „Administrator“
- ❌ „Frau Huber“, „Max“

Eine Person kann **mehrere Rollen** haben (eine Lehrerin kann im Bibliothekssystem auch „Mitglied“ sein). Mehrere Personen können **dieselbe Rolle** haben (alle Kunden).

### Arten von Akteuren

| Art | Beschreibung | Position im Diagramm | Beispiel |
|-----|--------------|---------------------|----------|
| **Primärer Akteur** | **startet** den Anwendungsfall, hat das Ziel | meist **links** | Kunde, Schüler |
| **Sekundärer Akteur** | wird vom System **zur Hilfe** gerufen | meist **rechts** | Zahlungsdienst, E-Mail-Server |
| **Externes System** | anderes Softwaresystem als Akteur | links oder rechts | Bank-API, Wetterdienst |
| **Zeit** | zeitgesteuerter Auslöser | links | „Zeit“ für „Monatsbericht erstellen“ (täglich, monatlich) |

Externe Systeme werden manchmal als Rechteck mit dem Stereotyp «actor» oder «system» gezeichnet statt als Strichmännchen. Beides ist erlaubt.

### Akteure stehen **immer außerhalb** der Systemgrenze

Ein Akteur ist per Definition **nicht Teil** des Systems, sondern nutzt es von außen.

---

## 4. Anwendungsfälle und Systemgrenze

### Was ist ein guter Anwendungsfall?

Ein Anwendungsfall beschreibt ein **Ziel**, das ein Akteur mit dem System erreichen will und das ein **nützliches Ergebnis** liefert.

**Benennung:** **Verb + Objekt**, aus Sicht des Akteurs

| ✅ Gut | ❌ Schlecht | Warum schlecht? |
|--------|------------|-----------------|
| Bestellung aufgeben | Bestellung | kein Verb |
| Produkt suchen | Suchfeld | Teil der Oberfläche, kein Ziel |
| Noten einsehen | Login-Button klicken | einzelner Bedienschritt, kein eigenständiges Ziel |
| Konto verwalten | Datenbank aktualisieren | technische Sicht, nicht die des Akteurs |

### Die richtige Detailebene

**Test:** Würde der Akteur nach diesem Anwendungsfall **zufrieden aufhören** können, weil er etwas erreicht hat?

| Zu grob | Passend | Zu fein |
|---------|---------|---------|
| Shop benutzen | Bestellung aufgeben | Lieferadresse eintippen |
| Schule organisieren | Noten eintragen | Klasse im Dropdown wählen |

### Systemgrenze

- Rechteck, **oben der Name des Systems** (z. B. „MiniShop“)
- Alles **innerhalb** gehört zum System, was entwickelt werden muss
- **Akteure außerhalb**

---

## 5. Beziehungen

### 5.1 Assoziation (Akteur – Anwendungsfall)

Eine **durchgezogene Linie** zeigt, dass ein Akteur an einem Anwendungsfall beteiligt ist.

- Nur zwischen **Akteur und Anwendungsfall**
- **Nicht** zwischen zwei Akteuren und **nicht** zwischen zwei Anwendungsfällen
- Normalerweise **ohne Pfeilspitze**

### 5.2 «include» – „enthält immer“

Ein Anwendungsfall **schließt einen anderen immer mit ein**. Der inkludierte Anwendungsfall ist ein **Pflichtteil**.

```
Bestellung aufgeben ─ ─ ─«include»─ ─ ─▶ Bezahlen
```

- **Pfeilrichtung:** vom **Basis**-Anwendungsfall **zum inkludierten**
- **Lesart:** „Bestellung aufgeben **enthält immer** Bezahlen.“
- **Wozu?** Gemeinsame Teile **wiederverwenden**. Wenn „Bestellung aufgeben“ und „Abo abschließen“ beide „Bezahlen“ enthalten, wird „Bezahlen“ nur einmal modelliert.

### 5.3 «extend» – „kann erweitert werden, wenn …“

Ein Anwendungsfall **kann unter einer Bedingung** um einen anderen erweitert werden. Die Erweiterung ist **optional**.

```
Gutschein einlösen ─ ─ ─«extend»─ ─ ─▶ Bestellung aufgeben
                   [Gutscheincode eingegeben]
```

- **Pfeilrichtung:** vom **erweiternden** Anwendungsfall **zum Basis**-Anwendungsfall (also „umgekehrt“ zu include!)
- **Lesart:** „Gutschein einlösen **erweitert** Bestellung aufgeben, **wenn** ein Gutscheincode eingegeben wurde.“
- Die **Bedingung** steht in eckigen Klammern oder in einer Notiz am Pfeil.
- Optional kann im Basis-Anwendungsfall ein **Erweiterungspunkt** (extension point) angegeben werden, also die Stelle, an der die Erweiterung einhängt.
- Der Basis-Anwendungsfall funktioniert **auch ohne** die Erweiterung.

### 5.4 include und extend im Vergleich

| | «include» | «extend» |
|---|---|---|
| **Wann?** | **immer** | **manchmal**, unter einer Bedingung |
| **Pflicht oder optional?** | Pflichtteil | optional |
| **Pfeil zeigt …** | vom **Basis** zum **inkludierten** | vom **erweiternden** zum **Basis** |
| **Funktioniert der Basis-Anwendungsfall ohne?** | nein | ja |
| **Beispiel** | Geld abheben «include» PIN prüfen | Beleg drucken «extend» Geld abheben |
| **Merkhilfe** | „A **braucht** B“ | „B **ergänzt** A, falls …“ |

> **Merksatz:** Der Pfeil zeigt immer auf den Anwendungsfall, der **davon nichts wissen muss**. „Bezahlen“ muss nicht wissen, dass es von „Bestellung aufgeben“ verwendet wird. „Bestellung aufgeben“ muss nicht wissen, dass es Gutscheine gibt.

### 5.5 Generalisierung

**Durchgezogene Linie mit leerem Dreieck**, das Dreieck zeigt auf das **Allgemeinere**.

**Zwischen Akteuren:**

```
Mitglied ───────▷ Besucher
```

„Ein Mitglied **ist ein** Besucher.“ Das Mitglied **erbt** alle Anwendungsfälle des Besuchers (z. B. „Katalog durchsuchen“) und hat zusätzlich eigene („Buch ausleihen“).

**Zwischen Anwendungsfällen:**

```
Mit Karte bezahlen ───────▷ Bezahlen
Mit PayPal bezahlen ──────▷ Bezahlen
```

„Mit Karte bezahlen“ ist eine **spezielle Variante** von „Bezahlen“.

> ⚠ **Sparsam verwenden!** Zu viele Beziehungen machen das Diagramm schwer lesbar. Ein einfaches Diagramm mit nur Akteuren, Anwendungsfällen und Assoziationen ist oft das beste.

---

## 6. Use-Case-Beschreibung

Das Diagramm zeigt nur die **Namen** der Anwendungsfälle. Was genau passiert, steht in einer **Use-Case-Beschreibung** (auch „Use-Case-Spezifikation“). Sie ist eine **Tabelle** nach fester Schablone.

### Schablone

| Feld | Inhalt |
|------|--------|
| **Name** | Name des Anwendungsfalls (wie im Diagramm) |
| **Akteure** | primäre und sekundäre Akteure |
| **Kurzbeschreibung** | 1–2 Sätze: Was ist das Ziel? |
| **Auslöser** | Was startet den Anwendungsfall? |
| **Vorbedingung** | Was muss vorher erfüllt sein? |
| **Hauptablauf** | nummerierte Schritte des Normalfalls („Happy Path“) |
| **Alternativabläufe** | Abweichungen und Fehlerfälle, mit Verweis auf den Schritt |
| **Nachbedingung** | Was gilt nach erfolgreichem Abschluss? |

### Beispiel: „Bestellung aufgeben“

| Feld | Inhalt |
|------|--------|
| **Name** | Bestellung aufgeben |
| **Akteure** | Kunde (primär), Zahlungsdienst (sekundär) |
| **Kurzbeschreibung** | Der Kunde bestellt die Produkte in seinem Warenkorb und bezahlt sie. |
| **Auslöser** | Der Kunde klickt im Warenkorb auf „Zur Kasse“. |
| **Vorbedingung** | Der Warenkorb enthält mindestens ein Produkt. |
| **Hauptablauf** | 1. Das System zeigt die Bestellübersicht.<br>2. Der Kunde meldet sich an (**include** „Anmelden“).<br>3. Der Kunde gibt die Lieferadresse ein.<br>4. Der Kunde bezahlt (**include** „Bezahlen“).<br>5. Das System speichert die Bestellung.<br>6. Das System zeigt die Bestätigung an. |
| **Alternativabläufe** | 3a. Der Kunde gibt einen Gutscheincode ein → **extend** „Gutschein einlösen“, dann weiter mit 4.<br>4a. Die Zahlung schlägt fehl → das System zeigt eine Fehlermeldung, weiter mit 4.<br>*. Der Kunde bricht ab → keine Bestellung wird gespeichert. |
| **Nachbedingung** | Die Bestellung ist gespeichert und bezahlt, der Warenkorb ist leer. |

---

## 7. Vom Use Case zum Aktivitätsdiagramm

Use-Case-Diagramm, Use-Case-Beschreibung und Aktivitätsdiagramm **ergänzen sich**:

| | Use-Case-Diagramm | Use-Case-Beschreibung | Aktivitätsdiagramm |
|---|---|---|---|
| **Frage** | **Was** kann das System? | **Was genau** passiert in einem Fall? | **Wie** läuft es Schritt für Schritt? |
| **Form** | Grafik, ganzes System | Tabelle, ein Anwendungsfall | Grafik, ein Anwendungsfall |
| **Reihenfolge** | nein | ja (nummeriert) | ja (Pfeile) |
| **Entscheidungen** | nein | als Alternativabläufe | als Rauten mit Guards |

**Vorgehen:** Jeder **Schritt** des Hauptablaufs wird eine **Aktion**, jeder **Alternativablauf** wird eine **Entscheidung** im Aktivitätsdiagramm. Die beteiligten Akteure und das System werden zu **Swimlanes**.

> Das Aktivitätsdiagramm „Bestellung mit Swimlanes“ aus dem vorigen Sprint ist genau so ein Detail zum Anwendungsfall „Bestellung aufgeben“.

---

## 8. Beispiele

### Beispiel 1 – Einfaches Use-Case-Diagramm: MiniShop

Nur Akteure, Anwendungsfälle, Assoziationen und Systemgrenze.

![Use-Case-Diagramm: MiniShop](uc_bilder/beispiel1.png)

**Lesart:**
- Ein **Kunde** kann Produkte durchsuchen, Produktdetails ansehen und eine Bestellung aufgeben.
- Ein **Administrator** kann Produkte verwalten.

### Beispiel 2 – include, extend und sekundärer Akteur

![Use-Case-Diagramm: Bestellung mit include und extend](uc_bilder/beispiel2.png)

**Lesart:**
- „Bestellung aufgeben“ enthält **immer** „Anmelden“ und „Bezahlen“ («include»).
- „Gutschein einlösen“ **erweitert** „Bestellung aufgeben“, **wenn** ein Gutscheincode eingegeben wurde («extend»).
- Beim Bezahlen wird der **Zahlungsdienst** als sekundärer Akteur (rechts) eingebunden.

### Beispiel 3 – Generalisierung: Schulbibliothek

![Use-Case-Diagramm: Schulbibliothek](uc_bilder/beispiel3.png)

**Lesart:**
- Ein **Besucher** kann den Katalog durchsuchen.
- Ein **Mitglied** ist ein spezieller Besucher (Generalisierung). Es kann **zusätzlich** Bücher ausleihen und die Leihfrist verlängern.
- Beim Ausleihen wird **immer** der Ausweis geprüft («include»).
- Ein **Bibliothekar** wirkt beim Ausleihen mit und nimmt Bücher zurück. Ist die Leihfrist überschritten, wird zusätzlich eine Mahngebühr berechnet («extend»).

---

## 9. Häufige Fehler

| ❌ Fehler | ✅ Richtig |
|----------|-----------|
| Akteur steht **innerhalb** der Systemgrenze | Akteure immer **außerhalb** |
| Systemgrenze **ohne Namen** | Systemname oben im Rechteck |
| Anwendungsfall ist ein **Substantiv** („Datenbank“, „Bestellung“) | **Verb + Objekt** („Bestellung aufgeben“) |
| Anwendungsfall ist ein **Bedienschritt** („Button klicken“, „Feld ausfüllen“) | ein **Ziel** mit nützlichem Ergebnis |
| **Linie zwischen zwei Akteuren** | keine Verbindung oder Generalisierung |
| **Durchgezogene Linie zwischen zwei Anwendungsfällen** | «include», «extend» oder Generalisierung |
| **Reihenfolge** wird mit Pfeilen dargestellt („erst A, dann B“) | Reihenfolge gehört ins Aktivitätsdiagramm |
| **include/extend verwechselt** oder Pfeil falsch herum | include: Basis → Pflichtteil; extend: Erweiterung → Basis |
| Akteur ist eine **konkrete Person** („Herr Müller“) | eine **Rolle** („Lehrer“) |
| **Zu viele** Beziehungen, unübersichtlich | lieber einfach halten, Details in die Beschreibung |

---

## 10. So erstellst Du ein Use-Case-Diagramm

1. **System benennen:** Wie heißt das System? → Systemgrenze zeichnen.
2. **Akteure finden:** Wer nutzt das System? Welche externen Systeme sind beteiligt? → außerhalb einzeichnen.
3. **Ziele sammeln:** Was will jeder Akteur mit dem System **erreichen**? → als „Verb + Objekt“ formulieren.
4. **Detailebene prüfen:** Zu grob? Zu fein? Bedienschritte entfernen.
5. **Assoziationen** zwischen Akteuren und Anwendungsfällen ziehen.
6. **Beziehungen** nur dort ergänzen, wo sie wirklich helfen: gemeinsame Pflichtteile → «include», optionale Zusätze → «extend», Spezialisierungen → Generalisierung.
7. **Prüfen** mit der Fehlertabelle aus Kapitel 9.
8. Für wichtige Anwendungsfälle eine **Use-Case-Beschreibung** schreiben.

**Tipp:** Akteure und Anwendungsfälle findet man oft in Textbeschreibungen. **Substantive** für Personen und Rollen → Akteure. **Verben** mit Objekt → Anwendungsfälle.

---

## 11. Werkzeuge

| Werkzeug | Hinweis |
|----------|---------|
| [draw.io / diagrams.net](https://app.diagrams.net) | links „Weitere Formen“ → „UML“ aktivieren; enthält Akteur, Ellipse und Systemgrenze |
| [PlantUML](https://plantuml.com/de/use-case-diagram) | textbasiert, Vorschau mit der VS-Code-Erweiterung „PlantUML“ |
| Papier und Stift | für erste Entwürfe völlig in Ordnung |

<details>
<summary><strong>PlantUML-Code zu Beispiel 2</strong></summary>

```plantuml
@startuml
left to right direction
actor Kunde
actor Zahlungsdienst
rectangle MiniShop {
  usecase "Bestellung aufgeben" as UC1
  usecase "Anmelden" as UC2
  usecase "Bezahlen" as UC3
  usecase "Gutschein einlösen" as UC4
}
Kunde -- UC1
UC1 ..> UC2 : <<include>>
UC1 ..> UC3 : <<include>>
UC4 ..> UC1 : <<extend>>
UC3 -- Zahlungsdienst
@enduml
```
</details>

**PlantUML-Kurzreferenz:**

| Element | PlantUML |
|---------|----------|
| Akteur | `actor Kunde` |
| Anwendungsfall | `usecase "Bestellung aufgeben" as UC1` |
| Systemgrenze | `rectangle MiniShop { … }` |
| Assoziation | `Kunde -- UC1` |
| include | `UC1 ..> UC2 : <<include>>` |
| extend | `UC4 ..> UC1 : <<extend>>` |
| Generalisierung | `Mitglied --\|> Besucher` |
| Layout von links nach rechts | `left to right direction` |

---

## 12. Zusammenfassung

- Das **Use-Case-Diagramm** zeigt, **wer** (Akteure) **was** (Anwendungsfälle) mit einem System tun kann, und **wo** das System endet (Systemgrenze).
- Es beschreibt **Ziele**, keine Abläufe und keine Reihenfolge.
- **Akteure** sind **Rollen** oder externe Systeme und stehen **außerhalb** der Systemgrenze.
- **Anwendungsfälle** werden als **Verb + Objekt** benannt und liefern ein nützliches Ergebnis.
- **«include»** = immer, Pfeil vom Basis zum Pflichtteil.
- **«extend»** = optional unter Bedingung, Pfeil von der Erweiterung zum Basis.
- **Generalisierung** = „ist eine spezielle Art von“, leeres Dreieck zeigt zum Allgemeinen.
- Details stehen in der **Use-Case-Beschreibung**, der Ablauf im **Aktivitätsdiagramm**.

---

## Hilfreiche Links

- PlantUML Use-Case-Diagramm: [plantuml.com/de/use-case-diagram](https://plantuml.com/de/use-case-diagram)
- draw.io: [app.diagrams.net](https://app.diagrams.net)
- OMG – UML-Spezifikation: [omg.org/spec/UML](https://www.omg.org/spec/UML)
