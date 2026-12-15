# Sprint UML – Klassendiagramm: Lernunterlagen

> **Inhalt:** Input und Theorie zum UML-Klassendiagramm, mit TypeScript-Code zu jedem Element
> **Siehe auch:** `Klassendiagramm_1_Themenuebersicht.md` (Kompetenzen) · `Klassendiagramm_3_Aufgaben.md` (Aufgaben)
> **Bilder:** Die Diagramme liegen im Ordner `kd_bilder/` neben dieser Datei.

---

## Inhaltsverzeichnis

1. [Was ist ein Klassendiagramm?](#1-was-ist-ein-klassendiagramm)
2. [Aufbau einer Klasse](#2-aufbau-einer-klasse)
3. [Sichtbarkeiten: public, private, protected](#3-sichtbarkeiten-public-private-protected)
4. [Klasse, abstrakte Klasse, Interface](#4-klasse-abstrakte-klasse-interface)
5. [Beziehungen](#5-beziehungen)
6. [Gesamtbeispiel: MiniShop](#6-gesamtbeispiel-minishop)
7. [Häufige Fehler](#7-häufige-fehler)
8. [So erstellst Du ein Klassendiagramm](#8-so-erstellst-du-ein-klassendiagramm)
9. [Werkzeuge](#9-werkzeuge)
10. [Zusammenfassung](#10-zusammenfassung)

---

## 1. Was ist ein Klassendiagramm?

Das **Klassendiagramm** ist das wichtigste **Strukturdiagramm** der UML. Es zeigt den **Aufbau** eines Programms:

- Welche **Klassen** und **Interfaces** gibt es?
- Welche **Attribute** (Daten) und **Methoden** (Verhalten) haben sie?
- Wer darf worauf **zugreifen**?
- Wie hängen die Klassen **zusammen**?

| Aktivitätsdiagramm / Use-Case-Diagramm | Klassendiagramm |
|----------------------------------------|-----------------|
| Verhaltensdiagramm: **Was passiert?** | Strukturdiagramm: **Wie ist es aufgebaut?** |
| zeigt Abläufe oder Ziele | zeigt Bausteine und ihre Beziehungen |
| keine Aussage über Code-Struktur | lässt sich fast 1 : 1 in Code übersetzen |

**Einsatz:**
- **Planung:** Klassen entwerfen, **bevor** programmiert wird
- **Dokumentation:** bestehenden Code verständlich darstellen
- **Kommunikation:** im Team über die Struktur sprechen

> **Merke:** Ein Klassendiagramm ist der **Bauplan** des Codes. Jede Klasse im Diagramm wird eine `class` im Code, jedes Attribut ein Feld, jede Methode eine Methode.

---

## 2. Aufbau einer Klasse

Eine Klasse wird als **Rechteck mit drei Abschnitten** gezeichnet:

![Aufbau einer Klasse](kd_bilder/aufbau.png)

| Abschnitt | Inhalt | Schreibweise |
|-----------|--------|--------------|
| **1. Name** | Klassenname, fett, im Singular, groß geschrieben | `Konto` |
| **2. Attribute** | Daten, die jedes Objekt der Klasse hat | `Sichtbarkeit name: Typ` → `- kontostand: number` |
| **3. Methoden** | Verhalten, also was ein Objekt kann | `Sichtbarkeit name(parameter: Typ): Rückgabetyp` → `+ abheben(betrag: number): boolean` |

**Regeln:**
- Klassennamen im **Singular** und in **PascalCase**: `Konto`, `Bestellposition`
- Attribute und Methoden in **camelCase**: `kontostand`, `getKontostand()`
- Methoden **immer mit Klammern**, auch ohne Parameter: `getKontostand()`
- Gibt eine Methode nichts zurück: Rückgabetyp `void`
- Abschnitte dürfen leer bleiben, werden aber trotzdem gezeichnet

**Dasselbe in TypeScript:**

```ts
// Klasse mit Sichtbarkeiten
export class Konto {
  private kontonummer: string;
  private kontostand: number;
  protected inhaber: string;

  constructor(kontonummer: string, inhaber: string) {
    this.kontonummer = kontonummer;
    this.inhaber = inhaber;
    this.kontostand = 0;
  }

  public einzahlen(betrag: number): void {
    this.kontostand += betrag;
    this.protokollieren(`Einzahlung ${betrag} auf ${this.kontonummer}`);
  }

  public abheben(betrag: number): boolean {
    if (betrag > this.kontostand) return false;
    this.kontostand -= betrag;
    this.protokollieren(`Abhebung ${betrag}`);
    return true;
  }

  public getKontostand(): number {
    return this.kontostand;
  }

  private protokollieren(text: string): void {
    console.log(text);
  }
}

const k: Konto = new Konto('AT12 3456', 'Anna');
k.einzahlen(100);              // ✅ public
console.log(k.getKontostand()); // ✅ public
// k.kontostand = 1000000;     // ❌ Fehler: 'kontostand' ist private
// k.inhaber;                  // ❌ Fehler: 'inhaber' ist protected
```

> In UML schreibt man den **Konstruktor** meist nicht ins Diagramm, wenn er nur die Attribute setzt.

---

## 3. Sichtbarkeiten: public, private, protected

Die **Sichtbarkeit** legt fest, **wer** auf ein Attribut oder eine Methode zugreifen darf.

| UML | TypeScript | Zugriff erlaubt für … | Typischer Einsatz |
|:---:|------------|----------------------|-------------------|
| **`+`** | `public` | **alle** | Methoden, die andere Klassen aufrufen sollen |
| **`-`** | `private` | **nur die Klasse selbst** | Attribute (Daten schützen), interne Hilfsmethoden |
| **`#`** | `protected` | die Klasse selbst **und ihre Unterklassen** | Attribute, die Unterklassen bei Vererbung brauchen |

```
                    eigene Klasse   Unterklasse   alle anderen
+  public               ✅              ✅             ✅
#  protected            ✅              ✅             ❌
-  private              ✅              ❌             ❌
```

### Kapselung

**Faustregel:** Attribute **private**, Methoden **public**.

Warum? Wenn jeder direkt `kontostand` ändern könnte, ließe sich ein Konto ins Minus setzen, ohne dass jemand prüft. Über die Methode `abheben()` kann die Klasse **kontrollieren**, ob eine Änderung erlaubt ist. Dieses Prinzip heißt **Kapselung**.

```ts
const k: Konto = new Konto('AT12 3456', 'Anna');
k.abheben(50);            // ✅ Klasse prüft selbst, ob genug Geld da ist
k.kontostand = 1000000;   // ❌ TypeScript-Fehler: 'kontostand' ist private
```

> ⚠ In TypeScript gilt der Schutz durch `private` nur beim **Kompilieren**. Für echten Schutz zur Laufzeit gibt es zusätzlich `#feld` (JavaScript-Private-Fields). Für das Klassendiagramm reicht `private`.

---

## 4. Klasse, abstrakte Klasse, Interface

![Klasse, abstrakte Klasse und Interface](kd_bilder/arten.png)

| | Klasse | Abstrakte Klasse | Interface |
|---|---|---|---|
| **Darstellung** | Name fett | Name *kursiv* und/oder `{abstract}` | `«interface»` über dem Namen |
| **Objekte erzeugen (`new`)?** | ✅ ja | ❌ nein | ❌ nein |
| **Attribute** | ✅ | ✅ | ❌ (im Kurs: nur Methoden) |
| **Methoden mit Code** | ✅ | ✅ | ❌ nur Signaturen |
| **Abstrakte Methoden** | ❌ | ✅ (*kursiv*) | alle Methoden sind abstrakt |
| **Wird verwendet mit …** | `extends` | `extends` | `implements` |
| **Eine Klasse kann … davon nutzen** | genau **eine** Oberklasse | genau **eine** Oberklasse | **beliebig viele** Interfaces |
| **Zweck** | konkrete Objekte | gemeinsame Basis für verwandte Klassen | **Vertrag**: „diese Methoden muss es geben“ |

### Abstrakte Klasse

Eine **abstrakte Klasse** ist eine **unvollständige** Vorlage. Sie enthält gemeinsamen Code für alle Unterklassen, aber man kann **keine Objekte** davon erzeugen.

Eine **abstrakte Methode** (im Diagramm *kursiv*) hat **keinen Code**. Jede Unterklasse **muss** sie selbst umsetzen.

> **Beispiel:** Es gibt keine „Person an sich“, nur Schüler oder Lehrer. Aber alle Personen haben einen Namen. → `Person` ist abstrakt, `getRolle()` ist abstrakt, weil jede Unterklasse ihre Rolle selbst kennt.

### Interface

Ein **Interface** ist ein **Vertrag**: Es legt nur fest, **welche Methoden** es geben muss, aber nicht, **wie** sie funktionieren. Klassen, die das Interface **realisieren**, müssen alle Methoden umsetzen.

> **Beispiel:** Kreditkarte und PayPal haben nichts gemeinsam, außer dass man mit beiden **bezahlen** kann. → Interface `Zahlungsart` mit `bezahlen()`.

### Abstrakte Klasse oder Interface?

| Frage | Antwort → |
|-------|-----------|
| Haben die Klassen **gemeinsame Daten oder gemeinsamen Code**? | **abstrakte Klasse** |
| Sind die Klassen **eng verwandt** („ist ein“)? | **abstrakte Klasse** |
| Geht es nur um eine **gemeinsame Fähigkeit** („kann …“)? | **Interface** |
| Soll eine Klasse **mehrere** solcher Fähigkeiten haben? | **Interfaces** (eine Klasse kann mehrere implementieren) |

---

## 5. Beziehungen

### Überblick

![Die fünf Beziehungen im Klassendiagramm](kd_bilder/beziehungen.png)

| Beziehung | Bedeutung | Linie | Pfeilspitze | Zeigt auf … | TypeScript |
|-----------|-----------|-------|-------------|-------------|------------|
| **Vererbung** | **is a** – A ist ein B | durchgezogen | leeres Dreieck ▷ | die **Oberklasse** | `class A extends B` |
| **Realisierung** | **realizes** – A erfüllt Vertrag B | **gestrichelt** | leeres Dreieck ▷ | das **Interface** | `class A implements B` |
| **Assoziation** | **has a** – A kennt / benutzt B | durchgezogen | offener Pfeil > | die **benutzte** Klasse | Attribut vom Typ `B` |
| **Aggregation** | A **besteht aus** B, Teile leben **unabhängig** | durchgezogen | **leere** Raute ◇ | Raute beim **Ganzen** | `B[]`, Teile werden **übergeben** |
| **Komposition** | A **besteht aus** B, Teile leben **nur mit dem Ganzen** | durchgezogen | **gefüllte** Raute ◆ | Raute beim **Ganzen** | `B[]`, Teile werden **im Ganzen erzeugt** |

> **Merksätze:**
> - **Dreieck** zeigt immer zum **Allgemeineren** (Oberklasse oder Interface).
> - **Durchgezogen + Dreieck = extends**, **gestrichelt + Dreieck = implements**.
> - Die **Raute** sitzt immer beim **Ganzen**, nie beim Teil.

### 5.1 Vererbung (is a)

Die Unterklasse **erbt** alle Attribute und Methoden der Oberklasse und kann **eigene** ergänzen oder geerbte **überschreiben**.

**Test:** Passt der Satz „**Ein Schüler ist eine Person**“? → Vererbung.

![Vererbung mit abstrakter Oberklasse](kd_bilder/vererbung.png)

- `Schueler` und `Lehrer` erben `vorname`, `nachname` und `getName()`.
- Beide **müssen** die abstrakte Methode `getRolle()` umsetzen.
- Die Attribute sind `#` (**protected**), damit die Unterklassen darauf zugreifen dürfen.

```ts
// Abstrakte Klasse und Vererbung (is a)
export abstract class Person {
  protected vorname: string;
  protected nachname: string;

  constructor(vorname: string, nachname: string) {
    this.vorname = vorname;
    this.nachname = nachname;
  }

  public getName(): string {
    return `${this.vorname} ${this.nachname}`;
  }

  public abstract getRolle(): string;   // muss von jeder Unterklasse umgesetzt werden
}

export class Schueler extends Person {
  private klasse: string;

  constructor(vorname: string, nachname: string, klasse: string) {
    super(vorname, nachname);           // Konstruktor der Oberklasse aufrufen
    this.klasse = klasse;
  }

  public getRolle(): string {
    return `Schüler der ${this.klasse}`;   // Zugriff auf protected vorname wäre hier erlaubt
  }

  public getKlasse(): string {
    return this.klasse;
  }
}

export class Lehrer extends Person {
  private kuerzel: string;

  constructor(vorname: string, nachname: string, kuerzel: string) {
    super(vorname, nachname);
    this.kuerzel = kuerzel;
  }

  public getRolle(): string {
    return `Lehrer (${this.kuerzel})`;
  }

  public getKuerzel(): string {
    return this.kuerzel;
  }
}

// const p = new Person('A', 'B');   // ❌ Fehler: abstrakte Klassen kann man nicht instanziieren
const personen: Person[] = [new Schueler('Ben', 'Gruber', '3AHIT'), new Lehrer('Eva', 'Huber', 'HUE')];
personen.forEach((p: Person): void => console.log(`${p.getName()}: ${p.getRolle()}`));
```

### 5.2 Realisierung (realizes)

Eine Klasse **realisiert** (implementiert) ein Interface, wenn sie **alle** seine Methoden umsetzt.

**Test:** Passt der Satz „**Kreditkarte kann als Zahlungsart verwendet werden**“ bzw. „Kreditkarte erfüllt den Vertrag Zahlungsart“? → Realisierung.

![Realisierung eines Interfaces](kd_bilder/realisierung.png)

```ts
// Interface und Realisierung (realizes)
export interface Zahlungsart {
  bezahlen(betrag: number): boolean;
  getName(): string;
}

export class Kreditkarte implements Zahlungsart {
  private kartennummer: string;
  private ablaufdatum: string;

  constructor(kartennummer: string, ablaufdatum: string) {
    this.kartennummer = kartennummer;
    this.ablaufdatum = ablaufdatum;
  }

  public bezahlen(betrag: number): boolean {
    console.log(`${betrag} € mit Karte ${this.kartennummer.slice(-4)} (gültig bis ${this.ablaufdatum}) bezahlt`);
    return true;
  }

  public getName(): string {
    return 'Kreditkarte';
  }
}

export class PayPal implements Zahlungsart {
  private email: string;

  constructor(email: string) {
    this.email = email;
  }

  public bezahlen(betrag: number): boolean {
    console.log(`${betrag} € über PayPal (${this.email}) bezahlt`);
    return true;
  }

  public getName(): string {
    return 'PayPal';
  }
}

// Programmiert gegen das Interface: jede Zahlungsart ist austauschbar
function kassieren(z: Zahlungsart, betrag: number): void {
  if (z.bezahlen(betrag)) console.log(`Bezahlt mit ${z.getName()}`);
}
kassieren(new PayPal('anna@example.com'), 49.9);
```

> **Vorteil:** Die Funktion `kassieren()` kennt nur das **Interface**. Eine neue Zahlungsart (z. B. Klarna) lässt sich ergänzen, ohne `kassieren()` zu ändern.

### 5.3 Assoziation, Aggregation und Komposition (has a)

Alle drei beschreiben eine **has-a-Beziehung**: Ein Objekt **hat** ein anderes Objekt bzw. **kennt** es. Sie unterscheiden sich darin, **wie eng** die Objekte verbunden sind.

![Assoziation, Aggregation und Komposition](kd_bilder/hasa.png)

| | Assoziation | Aggregation | Komposition |
|---|---|---|---|
| **Bedeutung** | A **kennt / benutzt** B | A **besteht aus** B (lose) | A **besteht aus** B (fest) |
| **Ganzes – Teil?** | nein | ja | ja |
| **Teil existiert ohne das Ganze?** | ja | **ja** | **nein** |
| **Teil kann zu mehreren Ganzen gehören?** | ja | ja | **nein** |
| **Symbol** | Linie, offener Pfeil | **leere** Raute beim Ganzen | **gefüllte** Raute beim Ganzen |
| **Beispiel** | Lehrer – Fach | Schulklasse ◇ Schüler | Haus ◆ Raum |
| **Begründung** | Der Lehrer unterrichtet das Fach, das Fach gehört aber nicht ihm. | Wird die Klasse aufgelöst, gibt es die Schüler weiterhin. | Wird das Haus abgerissen, gibt es auch die Räume nicht mehr. |

**Test für Aggregation oder Komposition:** „**Wenn ich das Ganze lösche, gibt es dann die Teile noch?**“
- **Ja** → Aggregation ◇
- **Nein** → Komposition ◆

**Im Code** zeigt sich der Unterschied daran, **wo die Teile erzeugt werden**:

```ts
// Assoziation, Aggregation, Komposition

// ---------- Assoziation (has a) ----------
export class Fach {
  private bezeichnung: string;
  constructor(bezeichnung: string) { this.bezeichnung = bezeichnung; }
  public getBezeichnung(): string { return this.bezeichnung; }
}

export class Lehrer {
  private name: string;
  private fach: Fach;                      // Lehrer "hat ein" Fach (Referenz)

  constructor(name: string, fach: Fach) {
    this.name = name;
    this.fach = fach;
  }

  public unterrichten(): void {
    console.log(`${this.name} unterrichtet ${this.fach.getBezeichnung()}`);
  }
}

// ---------- Aggregation (Teile existieren auch ohne das Ganze) ----------
export class Schueler {
  private name: string;
  constructor(name: string) { this.name = name; }
  public getName(): string { return this.name; }
}

export class Schulklasse {
  private bezeichnung: string;
  private schueler: Schueler[] = [];

  constructor(bezeichnung: string) { this.bezeichnung = bezeichnung; }

  // Schüler werden VON AUSSEN übergeben – sie existieren schon vorher
  public hinzufuegen(s: Schueler): void {
    this.schueler.push(s);
  }

  public getBezeichnung(): string { return this.bezeichnung; }
}

// ---------- Komposition (Teile entstehen und vergehen mit dem Ganzen) ----------
export class Raum {
  private name: string;
  private flaeche: number;
  constructor(name: string, flaeche: number) { this.name = name; this.flaeche = flaeche; }
  public getName(): string { return this.name; }
  public getFlaeche(): number { return this.flaeche; }
}

export class Haus {
  private adresse: string;
  private raeume: Raum[];

  constructor(adresse: string) {
    this.adresse = adresse;
    // Räume werden IM Haus erzeugt – ohne Haus gibt es sie nicht
    this.raeume = [new Raum('Küche', 12), new Raum('Wohnzimmer', 25)];
  }

  public getRaeume(): Raum[] { return [...this.raeume]; }
  public getAdresse(): string { return this.adresse; }
}

const ben: Schueler = new Schueler('Ben');
const klasse: Schulklasse = new Schulklasse('3AHIT');
klasse.hinzufuegen(ben);          // wird die Klasse aufgelöst, gibt es Ben weiterhin

const haus: Haus = new Haus('Marktstraße 1');
console.log(haus.getRaeume().map((r: Raum): string => r.getName()));   // Räume gehören fest zum Haus
new Lehrer('Frau Huber', new Fach('Mathematik')).unterrichten();
```

| | Aggregation | Komposition |
|---|---|---|
| Teile werden … | **von außen übergeben** (`hinzufuegen(s: Schueler)`) | **im Ganzen erzeugt** (`new Raum(...)` im Konstruktor) |
| Wer kennt die Teile noch? | auch andere Teile des Programms | nur das Ganze |

---

## 6. Gesamtbeispiel: MiniShop

Ein Klassendiagramm für einen kleinen Onlineshop mit **allen** Elementen dieses Sprints:

![Klassendiagramm MiniShop](kd_bilder/minishop.png)

**So liest man das Diagramm:**

| Beziehung | Aussage |
|-----------|---------|
| Kunde → Bestellung (Assoziation) | Ein Kunde **hat** Bestellungen. |
| Bestellung ◆ Bestellposition (Komposition) | Eine Bestellung **besteht aus** Positionen. Wird die Bestellung gelöscht, verschwinden auch die Positionen. |
| Bestellposition → Produkt (Assoziation) | Eine Position **verweist auf** ein Produkt. Das Produkt gibt es auch ohne die Bestellung. |
| Kategorie ◇ Produkt (Aggregation) | Eine Kategorie **enthält** Produkte. Wird die Kategorie gelöscht, bleiben die Produkte bestehen. |
| PhysischesProdukt, DigitalesProdukt ▷ Produkt (Vererbung) | Beide **sind** Produkte und erben `name`, `preis`, `getPreis()`. Jedes berechnet die Versandkosten anders. |
| Produkt ist abstrakt | Es gibt kein „Produkt an sich“, nur physische oder digitale. |
| Kreditkarte, PayPal ⇢▷ Zahlungsart (Realisierung) | Beide **erfüllen den Vertrag** Zahlungsart. |
| Bestellung → Zahlungsart (Assoziation) | Eine Bestellung **verwendet** eine Zahlungsart, egal welche. |

---

## 7. Häufige Fehler

| ❌ Fehler | ✅ Richtig |
|----------|-----------|
| Vererbungspfeil zeigt von der Ober- zur Unterklasse | Dreieck zeigt **zur Oberklasse** |
| Realisierung mit **durchgezogener** Linie | Realisierung **gestrichelt** |
| Klasse „realisiert“ eine normale Klasse | `implements` nur bei **Interfaces**, sonst Vererbung |
| Raute beim **Teil** gezeichnet | Raute immer beim **Ganzen** |
| Komposition, obwohl Teile unabhängig existieren | Löschtest: Teile überleben → **Aggregation** |
| Abstrakte Klasse nicht gekennzeichnet | Name *kursiv* und/oder `{abstract}` |
| Abstrakte Methode nicht kursiv | abstrakte Methoden *kursiv* |
| Sichtbarkeit fehlt oder falsches Symbol (`*`, `~`) | immer `+`, `-` oder `#` |
| Methode ohne Klammern (`+ fressen`) | `+ fressen(): void` |
| Typ fehlt (`- name`) | `- name: string` |
| Attribute public | Attribute meist **private** oder **protected** (Kapselung) |
| Klassenname im Plural (`Produkte`) | Singular (`Produkt`) |
| Vererbung, obwohl kein „ist ein“ (`Auto extends Motor`) | has a: `Auto` ◆ `Motor` |

---

## 8. So erstellst Du ein Klassendiagramm

1. **Klassen finden:** In der Aufgabenbeschreibung nach **Substantiven** suchen (Kunde, Bestellung, Produkt …).
2. **Attribute festlegen:** Welche **Daten** hat jede Klasse? Mit **Datentyp** und meist **private**.
3. **Methoden festlegen:** Nach **Verben** suchen (bestellen, bezahlen …). Meist **public**.
4. **Gemeinsamkeiten suchen:**
   - Mehrere Klassen mit gleichen Attributen und „ist ein“? → **Oberklasse**, evtl. **abstrakt**
   - Mehrere Klassen mit gleicher **Fähigkeit**, sonst unverwandt? → **Interface**
5. **has-a-Beziehungen ergänzen:** Wer **kennt** wen? Gibt es **Ganzes und Teile**? Löschtest → Aggregation oder Komposition.
6. **Sichtbarkeiten prüfen:** Attribute, die Unterklassen brauchen → **protected**.
7. **Prüfen** mit der Fehlertabelle aus Kapitel 7.

---

## 9. Werkzeuge

| Werkzeug | Hinweis |
|----------|---------|
| [draw.io / diagrams.net](https://app.diagrams.net) | links „Weitere Formen“ → „UML“; die Form „Class“ hat schon drei Abschnitte |
| [PlantUML](https://plantuml.com/de/class-diagram) | textbasiert, Vorschau mit der VS-Code-Erweiterung „PlantUML“ |
| Papier und Stift | für erste Entwürfe völlig in Ordnung |

<details>
<summary><strong>PlantUML-Code zum Beispiel „Vererbung“</strong></summary>

```plantuml
@startuml
abstract class Person {
  # vorname: string
  # nachname: string
  + getName(): string
  + {abstract} getRolle(): string
}
class Schueler {
  - klasse: string
  + getRolle(): string
  + getKlasse(): string
}
class Lehrer {
  - kuerzel: string
  + getRolle(): string
  + getKuerzel(): string
}
Person <|-- Schueler
Person <|-- Lehrer
@enduml
```
</details>

**PlantUML-Kurzreferenz:**

| Element | PlantUML |
|---------|----------|
| Klasse | `class Konto { - kontostand: number \n + einzahlen(betrag: number): void }` |
| Abstrakte Klasse | `abstract class Person` |
| Abstrakte Methode | `+ {abstract} getRolle(): string` |
| Interface | `interface Zahlungsart` |
| Vererbung | `Person <\|-- Schueler` |
| Realisierung | `Zahlungsart <\|.. Kreditkarte` |
| Assoziation | `Lehrer --> Fach` |
| Aggregation | `Schulklasse o-- Schueler` |
| Komposition | `Haus *-- Raum` |

---

## 10. Zusammenfassung

- Das **Klassendiagramm** zeigt die **Struktur** eines Programms: Klassen, Attribute, Methoden und Beziehungen.
- Eine Klasse hat **drei Abschnitte**: Name, Attribute (`- name: Typ`), Methoden (`+ name(param: Typ): Rückgabetyp`).
- **Sichtbarkeiten:** `+` public (alle), `-` private (nur die Klasse), `#` protected (Klasse und Unterklassen).
- **Abstrakte Klasse:** *kursiv*, keine Objekte, kann abstrakte Methoden haben. **Interface:** `«interface»`, nur Methodensignaturen.
- **is a** → Vererbung (durchgezogen, Dreieck zur Oberklasse, `extends`).
- **realizes** → Realisierung (gestrichelt, Dreieck zum Interface, `implements`).
- **has a** → Assoziation (offener Pfeil, Attribut vom Typ der anderen Klasse).
- **Aggregation** ◇: Teile leben unabhängig. **Komposition** ◆: Teile leben nur mit dem Ganzen. Die Raute sitzt beim **Ganzen**.

---

## Hilfreiche Links

- PlantUML Klassendiagramm: [plantuml.com/de/class-diagram](https://plantuml.com/de/class-diagram)
- TypeScript Handbook – Classes: [typescriptlang.org/docs/handbook/2/classes.html](https://www.typescriptlang.org/docs/handbook/2/classes.html)
- draw.io: [app.diagrams.net](https://app.diagrams.net)
