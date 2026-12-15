# Sprint UML – Klassendiagramm: Lernunterlagen

> **Inhalt:** Input und Theorie zum UML-Klassendiagramm, mit TypeScript-Code zu jedem Element
> **Siehe auch:** `Klassendiagramm_1_Themenuebersicht.md` (Kompetenzen) · `Klassendiagramm_3_Aufgaben.md` (Aufgaben)
> **Bilder:** Die Diagramme liegen im Ordner `kd_bilder/` neben dieser Datei.
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** (Klassen, Attribute, Methoden, Variablen) auf **Englisch**. So sehen Diagramm und Code genau gleich aus wie in der Praxis.

---

## Inhaltsverzeichnis

1. [Was ist ein Klassendiagramm?](#1-was-ist-ein-klassendiagramm)
2. [Aufbau einer Klasse](#2-aufbau-einer-klasse)
3. [Sichtbarkeiten: public, private, protected](#3-sichtbarkeiten-public-private-protected)
4. [Klasse, abstrakte Klasse, Interface](#4-klasse-abstrakte-klasse-interface)
5. [Beziehungen](#5-beziehungen)
6. [Multiplizitäten](#6-multiplizitäten)
7. [Gesamtbeispiel: MiniShop](#7-gesamtbeispiel-minishop)
8. [Häufige Fehler](#8-häufige-fehler)
9. [So erstellst Du ein Klassendiagramm](#9-so-erstellst-du-ein-klassendiagramm)
10. [Werkzeuge](#10-werkzeuge)
11. [Zusammenfassung](#11-zusammenfassung)

---

## 1. Was ist ein Klassendiagramm?

Das **Klassendiagramm** ist das wichtigste **Strukturdiagramm** der UML. Es zeigt den **Aufbau** eines Programms:

- Welche **Klassen** und **Interfaces** gibt es?
- Welche **Attribute** (Daten) und **Methoden** (Verhalten) haben sie?
- Wer darf worauf **zugreifen**?
- Wie hängen die Klassen **zusammen**, und **wie viele** Objekte sind jeweils beteiligt?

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
| **1. Name** | Klassenname, fett, im Singular | `Account` |
| **2. Attribute** | Daten, die jedes Objekt der Klasse hat | `Sichtbarkeit name: Typ` → `- balance: number` |
| **3. Methoden** | Verhalten, also was ein Objekt kann | `Sichtbarkeit name(parameter: Typ): Rückgabetyp` → `+ withdraw(amount: number): boolean` |

**Regeln:**
- Klassennamen im **Singular** und in **PascalCase**: `Account`, `OrderItem`
- Attribute und Methoden in **camelCase**: `balance`, `getBalance()`
- Alle Bezeichner auf **Englisch**
- Methoden **immer mit Klammern**, auch ohne Parameter: `getBalance()`
- Gibt eine Methode nichts zurück: Rückgabetyp `void`
- Abschnitte dürfen leer bleiben, werden aber trotzdem gezeichnet

**Dasselbe in TypeScript:**

```ts
// Klasse mit Sichtbarkeiten
export class Account {
  private accountNumber: string;
  private balance: number;
  protected owner: string;

  constructor(accountNumber: string, owner: string) {
    this.accountNumber = accountNumber;
    this.owner = owner;
    this.balance = 0;
  }

  public deposit(amount: number): void {
    this.balance += amount;
    this.log(`Einzahlung ${amount} auf ${this.accountNumber}`);
  }

  public withdraw(amount: number): boolean {
    if (amount > this.balance) return false;   // Klasse prüft selbst
    this.balance -= amount;
    this.log(`Abhebung ${amount}`);
    return true;
  }

  public getBalance(): number {
    return this.balance;
  }

  private log(text: string): void {
    console.log(text);
  }
}

const account: Account = new Account('AT12 3456', 'Anna');
account.deposit(100);               // ✅ public
console.log(account.getBalance());  // ✅ public
// account.balance = 1000000;       // ❌ Fehler: 'balance' ist private
// account.owner;                   // ❌ Fehler: 'owner' ist protected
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

Warum? Wenn jeder direkt `balance` ändern könnte, ließe sich ein Konto ins Minus setzen, ohne dass jemand prüft. Über die Methode `withdraw()` kann die Klasse **kontrollieren**, ob eine Änderung erlaubt ist. Dieses Prinzip heißt **Kapselung**.

```ts
const account: Account = new Account('AT12 3456', 'Anna');
account.withdraw(50);          // ✅ Klasse prüft selbst, ob genug Geld da ist
account.balance = 1000000;     // ❌ TypeScript-Fehler: 'balance' ist private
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

> **Beispiel:** Es gibt keine „Person an sich“, nur Schüler oder Lehrer. Aber alle Personen haben einen Namen. → `Person` ist abstrakt, `getRole()` ist abstrakt, weil jede Unterklasse ihre Rolle selbst kennt.

### Interface

Ein **Interface** ist ein **Vertrag**: Es legt nur fest, **welche Methoden** es geben muss, aber nicht, **wie** sie funktionieren. Klassen, die das Interface **realisieren**, müssen alle Methoden umsetzen.

> **Beispiel:** Kreditkarte und PayPal haben nichts gemeinsam, außer dass man mit beiden **bezahlen** kann. → Interface `PaymentMethod` mit `pay()`.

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

![Die drei Beziehungen im Klassendiagramm](kd_bilder/beziehungen.png)

| Beziehung | Bedeutung | Linie | Pfeilspitze | Zeigt auf … | TypeScript |
|-----------|-----------|-------|-------------|-------------|------------|
| **Vererbung** | **is a** – A ist ein B | durchgezogen | leeres Dreieck ▷ | die **Oberklasse** | `class A extends B` |
| **Realisierung** | **realizes** – A erfüllt Vertrag B | **gestrichelt** | leeres Dreieck ▷ | das **Interface** | `class A implements B` |
| **Assoziation** | **has a** – A kennt / benutzt B | durchgezogen | offener Pfeil > | die **benutzte** Klasse | Attribut vom Typ `B` |

> **Merksätze:**
> - **Dreieck** zeigt immer zum **Allgemeineren** (Oberklasse oder Interface).
> - **Durchgezogen + Dreieck = extends**, **gestrichelt + Dreieck = implements**.
> - **Offener Pfeil = has a**: A hat ein Attribut vom Typ B.

### 5.1 Vererbung (is a)

Die Unterklasse **erbt** alle Attribute und Methoden der Oberklasse und kann **eigene** ergänzen oder geerbte **überschreiben**.

**Test:** Passt der Satz „**Ein Student ist eine Person**“? → Vererbung.

![Vererbung mit abstrakter Oberklasse](kd_bilder/vererbung.png)

- `Student` und `Teacher` erben `firstName`, `lastName` und `getName()`.
- Beide **müssen** die abstrakte Methode `getRole()` umsetzen.
- Die Attribute sind `#` (**protected**), damit die Unterklassen darauf zugreifen dürfen.

```ts
// Abstrakte Klasse und Vererbung (is a)
export abstract class Person {
  protected firstName: string;
  protected lastName: string;

  constructor(firstName: string, lastName: string) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  public getName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  public abstract getRole(): string;   // muss jede Unterklasse selbst umsetzen
}

export class Student extends Person {
  private schoolClass: string;

  constructor(firstName: string, lastName: string, schoolClass: string) {
    super(firstName, lastName);        // Konstruktor der Oberklasse aufrufen
    this.schoolClass = schoolClass;
  }

  public getRole(): string {
    return `Schüler der ${this.schoolClass}`;
  }

  public getSchoolClass(): string {
    return this.schoolClass;
  }
}

export class Teacher extends Person {
  private shortName: string;

  constructor(firstName: string, lastName: string, shortName: string) {
    super(firstName, lastName);
    this.shortName = shortName;
  }

  public getRole(): string {
    return `Lehrer (${this.shortName})`;   // Zugriff auf protected firstName wäre hier erlaubt
  }

  public getShortName(): string {
    return this.shortName;
  }
}

// const p = new Person('A', 'B');   // ❌ Fehler: abstrakte Klassen kann man nicht instanziieren
const people: Person[] = [new Student('Ben', 'Gruber', '3AHIT'), new Teacher('Eva', 'Huber', 'HUE')];
people.forEach((p: Person): void => console.log(`${p.getName()}: ${p.getRole()}`));
```

### 5.2 Realisierung (realizes)

Eine Klasse **realisiert** (implementiert) ein Interface, wenn sie **alle** seine Methoden umsetzt.

**Test:** Passt der Satz „**CreditCard kann als PaymentMethod verwendet werden**“ bzw. „CreditCard erfüllt den Vertrag PaymentMethod“? → Realisierung.

![Realisierung eines Interfaces](kd_bilder/realisierung.png)

```ts
// Interface und Realisierung (realizes)
export interface PaymentMethod {
  pay(amount: number): boolean;
  getName(): string;
}

export class CreditCard implements PaymentMethod {
  private cardNumber: string;
  private expiryDate: string;

  constructor(cardNumber: string, expiryDate: string) {
    this.cardNumber = cardNumber;
    this.expiryDate = expiryDate;
  }

  public pay(amount: number): boolean {
    console.log(`${amount} € mit Karte ${this.cardNumber.slice(-4)} (gültig bis ${this.expiryDate}) bezahlt`);
    return true;
  }

  public getName(): string {
    return 'Kreditkarte';
  }
}

export class PayPal implements PaymentMethod {
  private email: string;

  constructor(email: string) {
    this.email = email;
  }

  public pay(amount: number): boolean {
    console.log(`${amount} € über PayPal (${this.email}) bezahlt`);
    return true;
  }

  public getName(): string {
    return 'PayPal';
  }
}

// Programmiert gegen das Interface: jede Zahlungsart ist austauschbar
function checkout(method: PaymentMethod, amount: number): void {
  if (method.pay(amount)) console.log(`Bezahlt mit ${method.getName()}`);
}
checkout(new PayPal('anna@example.com'), 49.9);
```

> **Vorteil:** Die Funktion `checkout()` kennt nur das **Interface**. Eine neue Zahlungsart (z. B. `Klarna`) lässt sich ergänzen, ohne `checkout()` zu ändern.

### 5.3 Assoziation (has a)

Eine **Assoziation** beschreibt, dass ein Objekt ein anderes **kennt** oder **benutzt**. Im Code heißt das: Die Klasse hat ein **Attribut vom Typ der anderen Klasse**.

**Test:** Passt der Satz „**Ein Customer hat Orders**“ bzw. „**Ein Teacher unterrichtet Subjects**“? → Assoziation.

- **Pfeilrichtung** (Navigierbarkeit): Der offene Pfeil zeigt zu der Klasse, die **gekannt wird**. `Customer → Order` heißt: `Customer` hat ein Attribut mit Orders, aber `Order` muss den Kunden nicht kennen.
- Ohne Pfeilspitze bedeutet eine Assoziation: Die Richtung ist (noch) nicht festgelegt.
- An beiden Enden stehen **Multiplizitäten** (Kapitel 6).

> **is a oder has a?** „Ein Auto **ist ein** Motor“ ist falsch, „ein Auto **hat einen** Motor“ ist richtig → **Assoziation**, keine Vererbung.

---

## 6. Multiplizitäten

### Was ist eine Multiplizität?

Eine **Multiplizität** gibt an, **wie viele** Objekte an einer Assoziation beteiligt sind. Sie steht als Zahl oder Bereich **an den Enden** der Assoziationslinie.

| Multiplizität | Bedeutung | Beispiel |
|:-------------:|-----------|----------|
| `1` | **genau eins** | Eine Bestellung gehört zu genau einem Kunden. |
| `0..1` | **keins oder eins** (optional) | Ein Schüler hat keinen oder einen Spind. |
| `*` oder `0..*` | **beliebig viele**, auch keins | Ein Kunde hat beliebig viele Bestellungen. |
| `1..*` | **mindestens eins** | Eine Bestellung hat mindestens eine Position. |
| `n..m` | **zwischen n und m** | Ein Team hat `2..5` Mitglieder. |

> `*` und `0..*` bedeuten dasselbe.

### Wo steht die Multiplizität? So liest man sie

Die Multiplizität steht immer **am anderen Ende**, also bei der Klasse, **deren Anzahl** sie angibt.

```
Customer  1 ─────────────▶ 0..*  Order
```

Man liest **zweimal**, einmal in jede Richtung:

1. **Von links nach rechts:** „Ein `Customer` hat **0..*** (beliebig viele) `Order`s.“ → Zahl **beim Order** lesen.
2. **Von rechts nach links:** „Eine `Order` gehört zu **1** (genau einem) `Customer`.“ → Zahl **beim Customer** lesen.

> **Merksatz:** „Ein **A** hat **[Zahl bei B]** **B**s.“ Die Zahl, die Du brauchst, steht immer **auf der gegenüberliegenden Seite**.

### Beispiele

![Assoziationen mit Multiplizitäten](kd_bilder/multiplizitaet.png)

| Diagramm | Lesart in beide Richtungen |
|----------|----------------------------|
| `Customer 1 → 0..* Order` | Ein Kunde hat **beliebig viele** Bestellungen. Eine Bestellung gehört zu **genau einem** Kunden. |
| `Student 1 → 0..1 Locker` | Ein Schüler hat **keinen oder einen** Spind. Ein Spind gehört zu **genau einem** Schüler. |
| `Teacher * → 1..* Subject` | Ein Lehrer unterrichtet **mindestens ein** Fach. Ein Fach wird von **beliebig vielen** Lehrern unterrichtet. |

### Multiplizitäten im Code

Die Multiplizität am **Pfeilende** bestimmt den **Typ des Attributs**:

| Multiplizität | TypeScript-Typ | Hinweis |
|:-------------:|----------------|---------|
| `1` | `Locker` | muss immer gesetzt sein, z. B. im Konstruktor |
| `0..1` | `Locker \| null` | vor der Verwendung auf `null` prüfen |
| `0..*` / `*` | `Order[]` | darf leer starten: `= []` |
| `1..*` | `Subject[]` | Konstruktor muss mindestens ein Element verlangen |

```ts
// Assoziation (has a) mit Multiplizitäten

// ---------- 1 : 0..*  →  Array, darf leer sein ----------
export class Order {
  private orderNumber: number;
  constructor(orderNumber: number) { this.orderNumber = orderNumber; }
  public getOrderNumber(): number { return this.orderNumber; }
}

export class Customer {
  private name: string;
  private orders: Order[] = [];            // 0..*: beliebig viele, anfangs keine

  constructor(name: string) { this.name = name; }

  public placeOrder(o: Order): void {
    this.orders.push(o);
  }

  public getName(): string { return this.name; }
}

// ---------- 1 : 0..1  →  Typ | null ----------
export class Locker {
  private number: number;
  constructor(number: number) { this.number = number; }
  public getNumber(): number { return this.number; }
}

export class Student {
  private name: string;
  private locker: Locker | null = null;    // 0..1: keiner oder genau einer

  constructor(name: string) { this.name = name; }

  public assignLocker(l: Locker): void {
    this.locker = l;
  }

  public getLockerInfo(): string {
    return this.locker === null
      ? `${this.name} hat keinen Spind`
      : `${this.name} hat Spind ${this.locker.getNumber()}`;
  }
}

// ---------- * : 1..*  →  Array, mindestens ein Element ----------
export class Subject {
  private title: string;
  constructor(title: string) { this.title = title; }
  public getTitle(): string { return this.title; }
}

export class Teacher {
  private name: string;
  private subjects: Subject[];             // 1..*: mindestens ein Fach

  constructor(name: string, firstSubject: Subject) {
    this.name = name;
    this.subjects = [firstSubject];        // Konstruktor erzwingt "mindestens eins"
  }

  public addSubject(s: Subject): void {
    this.subjects.push(s);
  }

  public getSubjects(): Subject[] {
    return [...this.subjects];
  }

  public getName(): string { return this.name; }
}

const anna: Customer = new Customer('Anna');
anna.placeOrder(new Order(1001));

const ben: Student = new Student('Ben');
console.log(ben.getLockerInfo());          // Ben hat keinen Spind
ben.assignLocker(new Locker(42));
console.log(ben.getLockerInfo());          // Ben hat Spind 42

const math: Subject = new Subject('Mathematik');
const huber: Teacher = new Teacher('Frau Huber', math);
const gruber: Teacher = new Teacher('Herr Gruber', math);   // dasselbe Fach, mehrere Lehrer (*)
console.log(huber.getSubjects().map((s: Subject): string => s.getTitle()), gruber.getName());
```

> Die Multiplizität am **Pfeilanfang** (z. B. `1` bei `Customer`) erscheint im Code nur, wenn auch die Gegenrichtung navigierbar ist. Sie ist trotzdem wichtig, weil sie eine **fachliche Regel** festhält („jede Bestellung hat genau einen Kunden“).

---

## 7. Gesamtbeispiel: MiniShop

Ein Klassendiagramm für einen kleinen Onlineshop mit **allen** Elementen dieses Sprints:

![Klassendiagramm MiniShop](kd_bilder/minishop.png)

**So liest man das Diagramm:**

| Beziehung | Aussage |
|-----------|---------|
| `Customer 1 → 0..* Order` | Ein Kunde hat beliebig viele Bestellungen, jede Bestellung gehört zu genau einem Kunden. |
| `Order 1 → 1..* OrderItem` | Eine Bestellung hat mindestens eine Position, jede Position gehört zu genau einer Bestellung. |
| `OrderItem 0..* → 1 Product` | Jede Position verweist auf genau ein Produkt. Ein Produkt kann in beliebig vielen Positionen vorkommen. |
| `Category 1 → 0..* Product` | Eine Kategorie enthält beliebig viele Produkte, jedes Produkt gehört zu genau einer Kategorie. |
| `Order 0..* → 0..1 PaymentMethod` | Eine Bestellung hat keine (noch nicht bezahlt) oder eine Zahlungsart. Dieselbe Zahlungsart kann für viele Bestellungen verwendet werden. |
| `PhysicalProduct`, `DigitalProduct` ▷ `Product` | Beide **sind** Produkte und erben `name`, `price`, `getPrice()`. Jedes berechnet die Versandkosten anders. |
| `Product` ist abstrakt | Es gibt kein „Produkt an sich“, nur physische oder digitale. |
| `CreditCard`, `PayPal` ⇢▷ `PaymentMethod` | Beide **erfüllen den Vertrag** `PaymentMethod`. |

> Im Diagramm stehen die Attribute für Assoziationen (`orders: Order[]`, `paymentMethod: PaymentMethod | null`) zusätzlich in der Klasse. Das ist erlaubt und zeigt die Umsetzung im Code. Viele Teams lassen sie weg, weil die Linie dieselbe Information enthält.

---

## 8. Häufige Fehler

| ❌ Fehler | ✅ Richtig |
|----------|-----------|
| Vererbungspfeil zeigt von der Ober- zur Unterklasse | Dreieck zeigt **zur Oberklasse** |
| Realisierung mit **durchgezogener** Linie | Realisierung **gestrichelt** |
| Klasse „realisiert“ eine normale Klasse | `implements` nur bei **Interfaces**, sonst Vererbung |
| Vererbung, obwohl kein „ist ein“ (`Car extends Engine`) | Assoziation: `Car → Engine` |
| **Multiplizitäten vertauscht** (Zahl auf der falschen Seite) | Zahl steht bei der Klasse, **deren Anzahl** sie angibt |
| Multiplizität fehlt an einem Ende | an **beiden** Enden angeben |
| `0..*` im Diagramm, aber im Code ein einzelnes Objekt | Code-Typ passend zur Multiplizität (`[]`, `\| null`) |
| Abstrakte Klasse nicht gekennzeichnet | Name *kursiv* und/oder `{abstract}` |
| Abstrakte Methode nicht kursiv | abstrakte Methoden *kursiv* |
| Sichtbarkeit fehlt oder falsches Symbol (`*`, `~`) | immer `+`, `-` oder `#` |
| Methode ohne Klammern (`+ eat`) | `+ eat(): void` |
| Typ fehlt (`- name`) | `- name: string` |
| Attribute public | Attribute meist **private** oder **protected** (Kapselung) |
| Klassenname im Plural (`Products`) | Singular (`Product`) |
| Deutsche und englische Bezeichner gemischt (`getPreis()`) | alle Bezeichner **englisch** (`getPrice()`) |

---

## 9. So erstellst Du ein Klassendiagramm

1. **Klassen finden:** In der Aufgabenbeschreibung nach **Substantiven** suchen (Kunde → `Customer`, Bestellung → `Order` …).
2. **Attribute festlegen:** Welche **Daten** hat jede Klasse? Mit **Datentyp** und meist **private**.
3. **Methoden festlegen:** Nach **Verben** suchen (bestellen → `placeOrder()`, bezahlen → `pay()`). Meist **public**.
4. **Gemeinsamkeiten suchen:**
   - Mehrere Klassen mit gleichen Attributen und „ist ein“? → **Oberklasse**, evtl. **abstrakt**
   - Mehrere Klassen mit gleicher **Fähigkeit**, sonst unverwandt? → **Interface**
5. **Assoziationen ergänzen:** Wer **kennt** wen? Pfeil zur gekannten Klasse.
6. **Multiplizitäten festlegen:** Für jede Assoziation **zwei Sätze** bilden („Ein A hat … Bs“, „Ein B gehört zu … As“) und die Zahlen eintragen.
7. **Sichtbarkeiten prüfen:** Attribute, die Unterklassen brauchen → **protected**.
8. **Prüfen** mit der Fehlertabelle aus Kapitel 8.

---

## 10. Werkzeuge

| Werkzeug | Hinweis |
|----------|---------|
| [draw.io / diagrams.net](https://app.diagrams.net) | links „Weitere Formen“ → „UML“; die Form „Class“ hat schon drei Abschnitte |
| [PlantUML](https://plantuml.com/de/class-diagram) | textbasiert, Vorschau mit der VS-Code-Erweiterung „PlantUML“ |
| Papier und Stift | für erste Entwürfe völlig in Ordnung |

<details>
<summary><strong>PlantUML-Code zum Beispiel „Multiplizitäten“</strong></summary>

```plantuml
@startuml
class Customer {
  - name: string
  - orders: Order[]
  + placeOrder(o: Order): void
}
class Order {
  - orderNumber: number
  + getOrderNumber(): number
}
class Student {
  - name: string
  - locker: Locker | null
  + assignLocker(l: Locker): void
}
class Locker {
  - number: number
  + getNumber(): number
}
Customer "1" --> "0..*" Order
Student "1" --> "0..1" Locker
@enduml
```
</details>

**PlantUML-Kurzreferenz:**

| Element | PlantUML |
|---------|----------|
| Klasse | `class Account { - balance: number \n + deposit(amount: number): void }` |
| Abstrakte Klasse | `abstract class Person` |
| Abstrakte Methode | `+ {abstract} getRole(): string` |
| Interface | `interface PaymentMethod` |
| Vererbung | `Person <\|-- Student` |
| Realisierung | `PaymentMethod <\|.. CreditCard` |
| Assoziation | `Teacher --> Subject` |
| Assoziation mit Multiplizitäten | `Customer "1" --> "0..*" Order` |

---

## 11. Zusammenfassung

- Das **Klassendiagramm** zeigt die **Struktur** eines Programms: Klassen, Attribute, Methoden und Beziehungen.
- Eine Klasse hat **drei Abschnitte**: Name, Attribute (`- name: Typ`), Methoden (`+ name(param: Typ): Rückgabetyp`).
- **Sichtbarkeiten:** `+` public (alle), `-` private (nur die Klasse), `#` protected (Klasse und Unterklassen).
- **Abstrakte Klasse:** *kursiv*, keine Objekte, kann abstrakte Methoden haben. **Interface:** `«interface»`, nur Methodensignaturen.
- **is a** → Vererbung (durchgezogen, Dreieck zur Oberklasse, `extends`).
- **realizes** → Realisierung (gestrichelt, Dreieck zum Interface, `implements`).
- **has a** → Assoziation (offener Pfeil, Attribut vom Typ der anderen Klasse).
- **Multiplizitäten** (`1`, `0..1`, `0..*`, `1..*`) stehen an beiden Enden. Die Zahl steht bei der Klasse, **deren Anzahl** sie angibt. Im Code: `Typ`, `Typ | null` oder `Typ[]`.
- Bezeichner immer **englisch**.

---

## Hilfreiche Links

- PlantUML Klassendiagramm: [plantuml.com/de/class-diagram](https://plantuml.com/de/class-diagram)
- TypeScript Handbook – Classes: [typescriptlang.org/docs/handbook/2/classes.html](https://www.typescriptlang.org/docs/handbook/2/classes.html)
- draw.io: [app.diagrams.net](https://app.diagrams.net)
