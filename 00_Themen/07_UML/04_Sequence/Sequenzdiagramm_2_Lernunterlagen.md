# Sprint UML – Sequenzdiagramm: Lernunterlagen

> **Inhalt:** Input und Theorie zum UML-Sequenzdiagramm, mit TypeScript-Code zu den Beispielen
> **Siehe auch:** `Sequenzdiagramm_1_Themenuebersicht.md` (Kompetenzen) · `Sequenzdiagramm_3_Aufgaben.md` (Aufgaben)
> **Bilder:** Die Diagramme liegen im Ordner `sd_bilder/` neben dieser Datei.
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** (Klassen, Objekte, Methoden, Variablen) auf **Englisch**

---

## Inhaltsverzeichnis

1. [Was ist ein Sequenzdiagramm?](#1-was-ist-ein-sequenzdiagramm)
2. [Lebenslinien](#2-lebenslinien)
3. [Nachrichten](#3-nachrichten)
4. [Aktivierungsbalken und Selbstaufruf](#4-aktivierungsbalken-und-selbstaufruf)
5. [Objekte erzeugen und zerstören](#5-objekte-erzeugen-und-zerstören)
6. [Kombinierte Fragmente: alt, opt, loop](#6-kombinierte-fragmente-alt-opt-loop)
7. [Vom Sequenzdiagramm zum Code](#7-vom-sequenzdiagramm-zum-code)
8. [Beispiele](#8-beispiele)
9. [Häufige Fehler](#9-häufige-fehler)
10. [So erstellst Du ein Sequenzdiagramm](#10-so-erstellst-du-ein-sequenzdiagramm)
11. [Werkzeuge](#11-werkzeuge)
12. [Zusammenfassung](#12-zusammenfassung)

---

## 1. Was ist ein Sequenzdiagramm?

Ein **Sequenzdiagramm** zeigt, **welche Objekte** in **welcher Reihenfolge** **welche Nachrichten** austauschen, um eine Aufgabe zu erledigen.

- Es gehört zu den **Verhaltensdiagrammen**, genauer zu den **Interaktionsdiagrammen**.
- Die **Zeit** verläuft **von oben nach unten**.
- Die beteiligten **Objekte** stehen **nebeneinander** oben.

### Abgrenzung

| | Aktivitätsdiagramm | Klassendiagramm | **Sequenzdiagramm** |
|---|---|---|---|
| **Frage** | Welche Schritte in welcher Reihenfolge? | Welche Klassen gibt es? | **Wer ruft wen wann auf?** |
| **Zeigt** | Ablauf, Entscheidungen | Struktur, Beziehungen | **Zusammenspiel der Objekte über die Zeit** |
| **Bausteine** | Aktionen, Rauten | Klassen, Pfeile | **Lebenslinien, Nachrichten** |
| **Zeit** | Pfeile zwischen Aktionen | keine | **von oben nach unten** |

**Einsatz:**
- Einen **Anwendungsfall** technisch durchdenken („Was passiert genau, wenn der Kunde bezahlt?“)
- **Schnittstellen** zwischen Komponenten klären (Frontend ↔ API)
- Bestehenden Code **verstehen** und **dokumentieren**
- Prüfen, ob das **Klassendiagramm** vollständig ist: Jede Nachricht braucht eine passende Methode.

> **Merke:** Das Klassendiagramm zeigt, **welche** Methoden es gibt. Das Sequenzdiagramm zeigt, **wann** und **von wem** sie aufgerufen werden.

---

## 2. Lebenslinien

Jeder Beteiligte bekommt eine **Lebenslinie**: einen Kopf oben und eine **gestrichelte senkrechte Linie** nach unten.

| Art | Darstellung | Beschriftung |
|-----|-------------|--------------|
| **Objekt** | Rechteck, Text **unterstrichen** | `objectName: ClassName`, z. B. `atm: Atm` |
| **Anonymes Objekt** | Rechteck, unterstrichen | `: ClassName`, z. B. `: Atm` |
| **Akteur** | Strichmännchen | Rolle, z. B. `Customer` |

- Der **Objektname** wird klein geschrieben (camelCase), der **Klassenname** groß (PascalCase), genau wie im Code: `const atm: Atm = new Atm(...)`.
- Die Reihenfolge von links nach rechts ist frei. Üblich: Akteur ganz links, dann die Objekte in der Reihenfolge, in der sie angesprochen werden.

---

## 3. Nachrichten

Eine **Nachricht** ist ein **Pfeil** von einer Lebenslinie zu einer anderen. Fast immer bedeutet sie: **Der Sender ruft eine Methode des Empfängers auf.**

![Elemente des Sequenzdiagramms](sd_bilder/elemente.png)

| Nachricht | Linie | Pfeilspitze | Bedeutung | Im Code |
|-----------|-------|-------------|-----------|---------|
| **Synchron** | durchgezogen | **gefüllt** ▶ | Sender **wartet**, bis der Empfänger fertig ist | normaler Methodenaufruf `b.doWork()` |
| **Antwort** | **gestrichelt** | offen > | Rückgabe an den Aufrufer | `return value` |
| **Asynchron** | durchgezogen | **offen** > | Sender **wartet nicht** und arbeitet sofort weiter | `fetch(...)`, `setTimeout(...)`, Event |
| **Selbstaufruf** | Schleife zurück zur eigenen Lebenslinie | gefüllt ▶ | Objekt ruft eigene Methode auf | `this.getTotal()` |
| **Erzeugung** | gestrichelt | offen > | Objekt wird erzeugt, Pfeil endet **am Kopf** | `new OrderItem(...)` |

### Beschriftung

- **Aufruf:** `methodName(arguments)`, z. B. `withdraw(50)`, `getBalance()`
- **Antwort:** der **Rückgabewert**, z. B. `120`, `true`, `cash`
- Die Methode muss es in der **Klasse des Empfängers** geben.

### Synchron oder asynchron?

| Synchron | Asynchron |
|----------|-----------|
| „Ich rufe Dich an und warte, bis Du antwortest.“ | „Ich schicke Dir eine Nachricht und mache weiter.“ |
| Aufrufer ist blockiert | Aufrufer läuft weiter |
| Antwort folgt **direkt** | Antwort kommt **später** (oder gar nicht) |
| `const balance: number = account.getBalance();` | `fetch(url).then(...)` |

> Antworten auf synchrone Nachrichten darf man weglassen, wenn sie nichts Wichtiges zurückgeben (`void`). Im Kurs zeichnen wir sie trotzdem, damit der Ablauf klar ist.

---

## 4. Aktivierungsbalken und Selbstaufruf

Ein **Aktivierungsbalken** (schmales Rechteck auf der Lebenslinie) zeigt, **wann ein Objekt gerade arbeitet**, also wann eine seiner Methoden läuft.

- Er **beginnt**, wenn das Objekt eine Nachricht empfängt.
- Er **endet**, wenn das Objekt antwortet.
- Ruft ein aktives Objekt ein anderes auf, bleibt sein eigener Balken **aktiv**, weil es auf die Antwort wartet.

Ein **Selbstaufruf** ist eine Nachricht an das eigene Objekt, z. B. `getTotal()` innerhalb von `pay()`. Im Code entspricht das `this.getTotal()`.

---

## 5. Objekte erzeugen und zerstören

**Erzeugung:** Ein gestrichelter Pfeil mit `create()` oder `new ClassName(...)` zeigt **direkt auf den Kopf** des neuen Objekts. Der Kopf steht deshalb **tiefer**, auf der Höhe der Erzeugung, nicht oben bei den anderen. Vorher existiert das Objekt nicht.

**Zerstörung:** Ein großes **X** am Ende der Lebenslinie zeigt, dass das Objekt ab hier nicht mehr existiert.

> In TypeScript gibt es kein `delete` für Objekte. Ein Objekt „stirbt“, wenn niemand mehr eine Referenz darauf hat (Garbage Collection). Das X verwendet man daher vor allem, um zu zeigen, dass ein Objekt **nicht mehr verwendet** werden soll, z. B. eine abgelaufene `Session`.

---

## 6. Kombinierte Fragmente: alt, opt, loop

Mit **kombinierten Fragmenten** lassen sich Bedingungen und Wiederholungen darstellen. Ein Fragment ist ein **Rahmen** um die betroffenen Nachrichten, links oben steht der **Operator**.

| Operator | Bedeutung | Entspricht im Code | Guard |
|----------|-----------|--------------------|-------|
| **`alt`** | **Alternative**: genau einer der Bereiche wird ausgeführt | `if … else if … else` | **jeder** Bereich hat einen Guard, der letzte oft `[else]` |
| **`opt`** | **optional**: wird nur ausgeführt, wenn die Bedingung gilt | `if` ohne `else` | ein Guard |
| **`loop`** | **Schleife**: wird wiederholt | `for`, `while`, `forEach` | Bedingung oder Anzahl, z. B. `[for each item]`, `[i < 3]` |

- Der **Guard** steht in **eckigen Klammern**: `[balance >= 50]`.
- Bei `alt` trennt eine **gestrichelte Linie** die Bereiche.
- Fragmente dürfen **verschachtelt** werden.

> **Merksatz:** `alt` = wenn/sonst · `opt` = nur wenn · `loop` = wiederhole

---

## 7. Vom Sequenzdiagramm zum Code

Ein Sequenzdiagramm lässt sich fast Zeile für Zeile in Code übersetzen:

| Im Diagramm | Im Code |
|-------------|---------|
| Lebenslinie `atm: Atm` | Objekt `atm` der Klasse `Atm` |
| Synchrone Nachricht `getBalance()` von `atm` an `account` | in einer Methode von `Atm`: `this.account.getBalance()` |
| Antwort `120` | `return this.balance;` in `getBalance()` |
| Selbstaufruf `getTotal()` | `this.getTotal()` |
| Erzeugung `new OrderItem(...)` | `new OrderItem(...)` |
| `alt [cond]` / `[else]` | `if (cond) { … } else { … }` |
| `opt [cond]` | `if (cond) { … }` |
| `loop [for each x]` | `for (const x of …)` / `forEach` |
| Asynchrone Nachricht `fetch(...)` | `fetch(...)` (Promise, `then` / `await`) |

> **Wichtig:** Damit eine Nachricht an `account` geschickt werden kann, muss der Sender `account` **kennen**. Im Klassendiagramm ist das eine **Assoziation** `Atm → Account`, im Code ein Attribut `private account: Account`.

---

## 8. Beispiele

### Beispiel 1 – Geldautomat (synchron, Antwort, alt)

![Sequenzdiagramm Geldautomat](sd_bilder/beispiel_atm.png)

**So liest man das Diagramm:**
1. Der Kunde ruft `withdraw(50)` am Automaten auf. Der Automat wird aktiv.
2. Der Automat fragt das Konto nach dem Kontostand (`getBalance()`). Das Konto antwortet mit `120`.
3. **`alt`:** Ist genug Geld da (`[balance >= 50]`), hebt der Automat ab (`withdraw(50)` am Konto) und gibt Bargeld aus. **Sonst** (`[else]`) meldet er „Not enough money“.

**Der passende Code:**

```ts
// Zum Sequenzdiagramm "Geldautomat": jede Nachricht ist ein Methodenaufruf
export class Account {
  private balance: number;

  constructor(balance: number) {
    this.balance = balance;
  }

  public getBalance(): number {
    return this.balance;
  }

  public withdraw(amount: number): boolean {
    this.balance -= amount;
    return true;
  }
}

export class Atm {
  private account: Account;

  constructor(account: Account) {
    this.account = account;
  }

  // Nachricht 1: Customer → atm: withdraw(50)
  public withdraw(amount: number): string {
    const balance: number = this.account.getBalance();   // Nachricht 2 + Antwort "120"

    if (balance >= amount) {                             // alt [balance >= 50]
      this.account.withdraw(amount);                     // Nachricht 3 + Antwort "true"
      return 'cash';                                     // Antwort an Customer
    } else {                                             // [else]
      return 'Not enough money';
    }
  }
}

const atm: Atm = new Atm(new Account(120));
console.log(atm.withdraw(50));   // cash
console.log(atm.withdraw(100));  // Not enough money
```

### Beispiel 2 – Bestellung im MiniShop (loop, create, Selbstaufruf, opt)

![Sequenzdiagramm Bestellung](sd_bilder/beispiel_shop.png)

**So liest man das Diagramm:**
1. **`loop`:** Für jedes Produkt im Warenkorb ruft der Kunde `addItem(product, quantity)` auf. Die Bestellung **erzeugt** dabei jeweils ein neues `OrderItem`. Der Kopf von `item` steht deshalb tiefer.
2. Der Kunde ruft `pay(payPal)` auf.
3. Die Bestellung berechnet mit einem **Selbstaufruf** `getTotal()` die Summe und ruft dann `pay(total)` bei PayPal auf.
4. **`opt`:** Nur wenn die Zahlung erfolgreich war, markiert sich die Bestellung als bezahlt.
5. Die Bestellung antwortet dem Kunden mit `true`.

**Der passende Code:**

```ts
// Zum Sequenzdiagramm "Bestellung": loop, create, Selbstaufruf, opt
export interface PaymentMethod {
  pay(amount: number): boolean;
}

export class PayPal implements PaymentMethod {
  public pay(amount: number): boolean {
    console.log(`PayPal: ${amount.toFixed(2)} € bezahlt`);
    return true;
  }
}

export interface Product {
  title: string;
  price: number;
}

export class OrderItem {
  private product: Product;
  private quantity: number;

  constructor(product: Product, quantity: number) {
    this.product = product;
    this.quantity = quantity;
  }

  public getSubtotal(): number {
    return this.product.price * this.quantity;
  }
}

export class Order {
  private items: OrderItem[] = [];
  private paid: boolean = false;

  public addItem(product: Product, quantity: number): void {
    const item: OrderItem = new OrderItem(product, quantity);   // create
    this.items.push(item);
  }

  public pay(method: PaymentMethod): boolean {
    const total: number = this.getTotal();                      // Selbstaufruf
    const success: boolean = method.pay(total);                 // Nachricht an payPal
    if (success) {                                              // opt [payment successful]
      this.markAsPaid();                                        // Selbstaufruf
    }
    return success;                                             // Antwort an Customer
  }

  private getTotal(): number {
    return this.items.reduce((sum: number, i: OrderItem): number => sum + i.getSubtotal(), 0);
  }

  private markAsPaid(): void {
    this.paid = true;
  }

  public isPaid(): boolean {
    return this.paid;
  }
}

// Customer
const cart: Product[] = [{ title: 'Headphones', price: 79.9 }, { title: 'Cable', price: 9.95 }];
const order: Order = new Order();
cart.forEach((p: Product): void => order.addItem(p, 1));   // loop [for each product in cart]
order.pay(new PayPal());
console.log(order.isPaid());
```

### Beispiel 3 – Daten laden in React mit `useEffect` (asynchron)

Der Ablauf aus Sprint 1 (API-Aufruf in `useEffect`) als Sequenzdiagramm:

![Sequenzdiagramm React: Daten laden](sd_bilder/beispiel_react.png)

**So liest man das Diagramm:**
1. Der Benutzer öffnet die Seite. Die Komponente rendert zuerst „Loading…“.
2. Nach dem Rendern läuft `useEffect()`, der `fetch("/products")` **asynchron** startet: offene Pfeilspitze, die Komponente wartet **nicht**.
3. Der Benutzer sieht inzwischen die Ladeanzeige.
4. **Später** kommt die Antwort der API.
5. **`alt`:** Bei Erfolg wird `setProducts(...)` aufgerufen, sonst `setError(...)`.
6. Durch den neuen State rendert die Komponente erneut und zeigt die Liste oder den Fehler.

> Genau das macht ein Sequenzdiagramm wertvoll: Man **sieht**, dass zwischen `fetch` und der Antwort Zeit vergeht und die Seite in der Zwischenzeit schon etwas anzeigt.

---

## 9. Häufige Fehler

| ❌ Fehler | ✅ Richtig |
|----------|-----------|
| Antwort mit **durchgezogener** Linie und gefüllter Spitze | Antwort **gestrichelt** mit offener Spitze |
| Synchrone Nachricht mit offener Spitze | synchron: **gefüllte** Spitze; offen = asynchron |
| Nachricht ohne Methodenname oder ohne Klammern (`login`) | `login(name, password)` |
| Methode existiert nicht in der Klasse des Empfängers | Methode im Klassendiagramm ergänzen oder richtigen Empfänger wählen |
| **Reihenfolge falsch**: Antwort steht über dem Aufruf, auf den sie antwortet | Zeit läuft **von oben nach unten** |
| Erzeugtes Objekt steht **oben** bei den anderen | Kopf auf Höhe der Erzeugung, gestrichelter Pfeil **auf den Kopf** |
| `alt` oder `opt` **ohne Guard** | jeder Bereich braucht `[Bedingung]` |
| `alt` mit nur einem Bereich | dann ist es `opt` |
| Objektname und Klassenname vertauscht (`Atm: atm`) | `atm: Atm` |
| Deutsche Bezeichner (`zeigeFehler()`) | englisch (`showError()`) |
| Jede Kleinigkeit modelliert, Diagramm wird riesig | nur die **wichtigen** Nachrichten, eher mehrere kleine Diagramme |

---

## 10. So erstellst Du ein Sequenzdiagramm

1. **Szenario festlegen:** Welcher Ablauf? Wo beginnt er? (z. B. „Kunde hebt 50 € ab“)
2. **Beteiligte finden:** Akteur und Objekte als Lebenslinien oben eintragen (`name: Class`).
3. **Auslöser zeichnen:** Erste Nachricht vom Akteur an das erste Objekt.
4. **Nachrichten der Reihe nach:** Wer ruft wen mit welcher Methode auf? Antworten nicht vergessen.
5. **Aktivierungsbalken** einzeichnen: von der empfangenen Nachricht bis zur Antwort.
6. **Bedingungen und Wiederholungen** mit `alt`, `opt`, `loop` und Guards ergänzen.
7. **Mit dem Klassendiagramm abgleichen:** Gibt es jede aufgerufene Methode in der Klasse des Empfängers? Kennt der Sender den Empfänger (Assoziation)?
8. **Prüfen** mit der Fehlertabelle aus Kapitel 9.

---

## 11. Werkzeuge

| Werkzeug | Hinweis |
|----------|---------|
| [PlantUML](https://plantuml.com/de/sequence-diagram) | für Sequenzdiagramme besonders praktisch, weil man sie zeilenweise schreibt |
| [sequencediagram.org](https://sequencediagram.org) | textbasiert direkt im Browser, sofortige Vorschau |
| [draw.io / diagrams.net](https://app.diagrams.net) | grafisch, Formen unter „UML“ |

<details>
<summary><strong>PlantUML-Code zu Beispiel 1 (Geldautomat)</strong></summary>

```plantuml
@startuml
actor Customer
participant "atm: Atm" as atm
participant "account: Account" as account

Customer -> atm : withdraw(50)
activate atm
atm -> account : getBalance()
activate account
account --> atm : 120
deactivate account
alt balance >= 50
  atm -> account : withdraw(50)
  activate account
  account --> atm : true
  deactivate account
  atm --> Customer : cash
else balance < 50
  atm --> Customer : "Not enough money"
end
deactivate atm
@enduml
```
</details>

**PlantUML-Kurzreferenz:**

| Element | PlantUML |
|---------|----------|
| Akteur | `actor Customer` |
| Objekt | `participant "atm: Atm" as atm` |
| Synchrone Nachricht | `atm -> account : getBalance()` |
| Antwort | `account --> atm : 120` |
| Asynchrone Nachricht | `page ->> api : fetch("/products")` |
| Selbstaufruf | `order -> order : getTotal()` |
| Aktivierung | `activate atm` / `deactivate atm` |
| Erzeugung | `create item` + `order --> item : new OrderItem(...)` |
| Zerstörung | `destroy session` |
| Alternative | `alt cond … else … end` |
| Optional | `opt cond … end` |
| Schleife | `loop cond … end` |

---

## 12. Zusammenfassung

- Ein **Sequenzdiagramm** zeigt, **wer wen wann** aufruft. Die Zeit läuft **von oben nach unten**.
- **Lebenslinien:** Objekte `name: Class` (unterstrichen) oder Akteure, mit gestrichelter Linie nach unten.
- **Synchron:** durchgezogen, gefüllte Spitze, Sender wartet. **Antwort:** gestrichelt, offene Spitze. **Asynchron:** durchgezogen, offene Spitze, Sender wartet nicht.
- **Aktivierungsbalken** zeigen, wann ein Objekt arbeitet. **Selbstaufrufe** sind Aufrufe eigener Methoden.
- **Erzeugung:** gestrichelter Pfeil auf den tiefer stehenden Kopf. **Zerstörung:** X am Ende der Lebenslinie.
- **Fragmente:** `alt` (wenn/sonst), `opt` (nur wenn), `loop` (wiederhole), immer mit **Guard**.
- Jede Nachricht entspricht einem **Methodenaufruf** und muss zum **Klassendiagramm** passen.

---

## Hilfreiche Links

- PlantUML Sequenzdiagramm: [plantuml.com/de/sequence-diagram](https://plantuml.com/de/sequence-diagram)
- sequencediagram.org: [sequencediagram.org](https://sequencediagram.org)
- draw.io: [app.diagrams.net](https://app.diagrams.net)
