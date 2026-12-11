# Design Patterns – Schulungsunterlagen

> **Zielgruppe:** Entwicklerinnen und Entwickler mit Grundkenntnissen in objektorientierter Programmierung
> **Dauer:** ca. 1 Tag (oder 4 × 90 Minuten)
> **Codebeispiele:** Java (lassen sich direkt auf C#, TypeScript, Kotlin usw. übertragen)

---

## Inhaltsverzeichnis

1. [Was sind Design Patterns?](#1-was-sind-design-patterns)
2. [Vorteile und Nachteile](#2-vorteile-und-nachteile)
3. [Grundlegende Prinzipien](#3-grundlegende-prinzipien)
4. [Observer](#4-observer-pattern)
5. [Strategy](#5-strategy-pattern)
6. [Factory](#6-factory-pattern)
7. [Singleton](#7-singleton-pattern)
8. [Die vier Patterns im Vergleich](#8-die-vier-patterns-im-vergleich)
9. [Übungsaufgaben](#9-übungsaufgaben)
10. [Kontrollfragen](#10-kontrollfragen)
11. [Glossar und Literatur](#11-glossar-und-literatur)

---

## 1. Was sind Design Patterns?

### Definition

Ein **Design Pattern** (Entwurfsmuster) ist eine **bewährte, wiederverwendbare Lösungsschablone für ein wiederkehrendes Entwurfsproblem** in der Softwareentwicklung.

Ein Pattern ist **kein fertiger Code**, den man kopiert, sondern eine Beschreibung, *wie* Klassen und Objekte zusammenarbeiten, um ein bestimmtes Problem elegant zu lösen.

> **Merksatz:** Ein Design Pattern ist wie ein Bauplan-Prinzip in der Architektur – „Treppenhaus mit Wendeltreppe“ beschreibt die Idee, nicht die konkreten Stufenmaße.

### Herkunft

| Jahr | Ereignis |
|------|----------|
| 1977 | Der Architekt **Christopher Alexander** beschreibt in *A Pattern Language* Muster für Gebäude und Städte. |
| 1987 | Kent Beck und Ward Cunningham übertragen die Idee auf Software. |
| 1994 | Erich Gamma, Richard Helm, Ralph Johnson und John Vlissides – die **„Gang of Four“ (GoF)** – veröffentlichen *Design Patterns: Elements of Reusable Object-Oriented Software* mit **23 klassischen Mustern**. |

### Aufbau eines Patterns

Jedes Pattern wird typischerweise mit vier Elementen beschrieben:

1. **Name** – ein gemeinsames Vokabular („Lass uns hier einen Observer verwenden“)
2. **Problem** – wann ist das Muster anwendbar?
3. **Lösung** – Elemente, Beziehungen, Verantwortlichkeiten
4. **Konsequenzen** – Vor- und Nachteile, Kompromisse

### Die drei Kategorien (nach GoF)

| Kategorie | Frage | Beispiele |
|-----------|-------|-----------|
| **Erzeugungsmuster** (Creational) | *Wie* werden Objekte erzeugt? | **Singleton**, **Factory Method**, Abstract Factory, Builder, Prototype |
| **Strukturmuster** (Structural) | Wie werden Klassen/Objekte *zusammengesetzt*? | Adapter, Decorator, Facade, Composite, Proxy, Bridge, Flyweight |
| **Verhaltensmuster** (Behavioral) | Wie *kommunizieren* Objekte und wie werden Verantwortlichkeiten verteilt? | **Observer**, **Strategy**, Command, Iterator, State, Template Method, Visitor … |

---

## 2. Vorteile und Nachteile

### ✅ Vorteile

| Vorteil | Erklärung |
|---------|-----------|
| **Bewährte Lösungen** | Man muss das Rad nicht neu erfinden; die Muster wurden in unzähligen Projekten erprobt. |
| **Gemeinsame Sprache** | „Wir nehmen eine Strategy“ ersetzt eine lange Erklärung – Kommunikation im Team wird schneller und präziser. |
| **Wartbarkeit** | Code wird strukturierter und leichter verständlich, besonders für neue Teammitglieder. |
| **Erweiterbarkeit** | Viele Muster sind darauf ausgelegt, neue Funktionalität ohne Änderung bestehenden Codes hinzuzufügen. |
| **Lose Kopplung** | Komponenten hängen weniger voneinander ab und sind leichter austauschbar und testbar. |
| **Wiederverwendbarkeit** | Gut entkoppelte Bausteine lassen sich in anderen Kontexten wiederverwenden. |
| **Dokumentation** | Ein Pattern-Name im Code (z. B. `PaymentStrategy`) dokumentiert die Absicht. |

### ❌ Nachteile und Risiken

| Nachteil | Erklärung |
|----------|-----------|
| **Overengineering** | Patterns werden eingesetzt, wo eine einfache Lösung reichen würde („Pattern-itis“). |
| **Mehr Komplexität** | Zusätzliche Klassen, Interfaces und Indirektionen erschweren das Nachvollziehen des Programmflusses. |
| **Lernkurve** | Wer die Muster nicht kennt, versteht den Code schlechter. |
| **Falsche Anwendung** | Ein Pattern im falschen Kontext verschlechtert das Design (Beispiel: Singleton als globale Variable). |
| **Sprachabhängigkeit** | Manche Muster gleichen nur Schwächen einer Sprache aus. In modernen Sprachen genügen oft Lambdas oder Funktionen (z. B. Strategy). |
| **Performance** | Zusätzliche Indirektionen können minimale Laufzeitkosten verursachen (meist vernachlässigbar). |

> **Faustregel:** Ein Pattern einsetzen, wenn das **Problem** tatsächlich auftritt – nicht weil das Pattern bekannt ist. *„Patterns are discovered, not invented.“*

---

## 3. Grundlegende Prinzipien

Design Patterns sind konkrete Anwendungen allgemeiner Entwurfsprinzipien. Wer die Prinzipien versteht, versteht auch, *warum* ein Pattern funktioniert, und kann gute Lösungen finden, für die es (noch) kein Pattern gibt.

Jedes Prinzip folgt hier demselben Aufbau: **Kernaussage → Problem → ❌ schlechtes Beispiel → ✅ besseres Beispiel → Warnsignale im Code**.

### Überblick

| Prinzip | Kurzformel |
|---------|-----------|
| **S**ingle Responsibility | Ein Grund zur Änderung |
| **O**pen/Closed | Erweitern statt ändern |
| **L**iskov Substitution | Unterklassen halten, was die Oberklasse verspricht |
| **I**nterface Segregation | Kleine, passgenaue Schnittstellen |
| **D**ependency Inversion | Abhängig von Abstraktionen |
| Programmiere gegen Schnittstellen | Interface statt konkreter Klasse |
| Komposition vor Vererbung | „hat ein“ statt „ist ein“ |
| Kapsle, was sich ändert | Variables vom Stabilen trennen |
| Lose Kopplung, hohe Kohäsion | Wenig Abhängigkeiten nach außen, starker Zusammenhalt nach innen |
| DRY | Wissen nur an einer Stelle |
| KISS | So einfach wie möglich |
| YAGNI | Nichts auf Vorrat bauen |

---

### 3.1 SOLID

SOLID ist ein Akronym, das **Robert C. Martin** („Uncle Bob“) Anfang der 2000er-Jahre bekannt gemacht hat. Die fünf Prinzipien zielen auf Code, der **verständlich, flexibel und wartbar** bleibt.

---

#### S – Single Responsibility Principle (SRP)

> **Eine Klasse sollte nur einen einzigen Grund haben, sich zu ändern.**

„Verantwortung“ heißt hier nicht „macht nur eine Sache“, sondern: Die Klasse dient **einer Interessengruppe** bzw. einem fachlichen Aspekt. Ändern sich die Anforderungen der Buchhaltung, soll nicht die Klasse angefasst werden, die auch den PDF-Export enthält.

**Problem:** Klassen mit vielen Verantwortlichkeiten („God Classes“) werden groß und unübersichtlich. Eine Änderung an einer Stelle kann unbeabsichtigt etwas anderes zerstören.

❌ **Verstoß:**

```java
public class Invoice {
    private List<Item> items;

    public double calculateTotal() { … }       // Fachlogik     -> Buchhaltung
    public void saveToDatabase() { … }          // Persistenz    -> IT/DBA
    public void printAsPdf() { … }              // Darstellung   -> Design/Marketing
    public void sendByEmail(String to) { … }    // Kommunikation -> Kundenservice
}
```

Diese Klasse hat **vier Gründe** sich zu ändern: neue Steuerregeln, Datenbankwechsel, neues PDF-Layout, anderer Mailserver.

✅ **Besser:**

```java
public class Invoice {                    // nur Fachlogik
    private List<Item> items;
    public double calculateTotal() { … }
}

public class InvoiceRepository {          // nur Persistenz
    public void save(Invoice invoice) { … }
}

public class InvoicePdfRenderer {         // nur Darstellung
    public byte[] render(Invoice invoice) { … }
}

public class InvoiceMailer {              // nur Versand
    public void send(Invoice invoice, String to) { … }
}
```

Jede Klasse ist jetzt klein, verständlich und **einzeln testbar**.

**Warnsignale:**
- Klassennamen mit „Manager“, „Handler“, „Utils“, „Helper“, „Processor“ ohne klaren Fokus
- Klassen mit mehreren hundert Zeilen
- Viele `import`s aus völlig unterschiedlichen Bereichen (DB, HTTP, UI …)
- Man beschreibt die Klasse mit „… **und** … **und** …“

---

#### O – Open/Closed Principle (OCP)

> **Software-Einheiten sollen offen für Erweiterung, aber geschlossen für Veränderung sein.** *(Bertrand Meyer, 1988)*

Neues Verhalten soll durch **neuen Code** (neue Klassen) hinzukommen, nicht durch **Ändern** von bestehendem, getestetem Code.

**Problem:** Jede Änderung an funktionierendem Code birgt das Risiko neuer Fehler und erfordert erneutes Testen.

❌ **Verstoß:**

```java
public class AreaCalculator {
    public double area(Object shape) {
        if (shape instanceof Circle c) {
            return Math.PI * c.radius() * c.radius();
        } else if (shape instanceof Rectangle r) {
            return r.width() * r.height();
        }
        // Neues Dreieck? -> Diese Methode muss geändert werden!
        throw new IllegalArgumentException();
    }
}
```

✅ **Besser:**

```java
public interface Shape {
    double area();
}

public record Circle(double radius) implements Shape {
    public double area() { return Math.PI * radius * radius; }
}

public record Rectangle(double width, double height) implements Shape {
    public double area() { return width * height; }
}

// Neue Form = neue Klasse, KEINE Änderung bestehender Klassen
public record Triangle(double base, double height) implements Shape {
    public double area() { return 0.5 * base * height; }
}

public class AreaCalculator {
    public double totalArea(List<Shape> shapes) {
        return shapes.stream().mapToDouble(Shape::area).sum();
    }
}
```

**Bezug zu Patterns:** Strategy, Observer, Factory Method und Decorator setzen das OCP direkt um.

**Warnsignale:**
- `switch`/`if-else`-Ketten über Typen oder Typ-Codes (`if (type.equals("A"))`), die sich an mehreren Stellen wiederholen
- `instanceof`-Kaskaden
- „Für jede neue Variante muss ich fünf Dateien anfassen.“

> **Hinweis:** Code kann nie gegen *alle* Änderungen geschlossen sein. Man schließt ihn gezielt gegen die Änderungen, die **wahrscheinlich** sind.

---

#### L – Liskov Substitution Principle (LSP)

> **Objekte einer Unterklasse müssen überall dort einsetzbar sein, wo die Oberklasse erwartet wird, ohne dass sich das Programm falsch verhält.** *(Barbara Liskov, 1987)*

Vererbung bedeutet nicht nur „hat dieselben Methoden“, sondern „**hält dieselben Versprechen**“ (Verhaltensvertrag).

**Regeln für Unterklassen:**
- Sie dürfen **keine strengeren Vorbedingungen** verlangen (z. B. keine zusätzlichen Einschränkungen für Parameter).
- Sie dürfen **keine schwächeren Nachbedingungen** liefern (z. B. nicht weniger garantieren).
- Sie dürfen **keine unerwarteten Exceptions** werfen.
- Invarianten der Oberklasse müssen erhalten bleiben.

❌ **Klassischer Verstoß – Quadrat erbt von Rechteck:**

```java
public class Rectangle {
    protected int width, height;
    public void setWidth(int w)  { this.width = w; }
    public void setHeight(int h) { this.height = h; }
    public int area() { return width * height; }
}

public class Square extends Rectangle {
    @Override public void setWidth(int w)  { this.width = w; this.height = w; }
    @Override public void setHeight(int h) { this.width = h; this.height = h; }
}

// Client-Code, der für Rectangle korrekt ist:
void resize(Rectangle r) {
    r.setWidth(5);
    r.setHeight(4);
    assert r.area() == 20;   // Mit Square: 16 -> Fehler!
}
```

Mathematisch *ist* ein Quadrat ein Rechteck, im Verhalten aber nicht: Beim Rechteck lassen sich Breite und Höhe unabhängig setzen.

❌ **Weiterer typischer Verstoß:**

```java
public class Bird { public void fly() { … } }

public class Penguin extends Bird {
    @Override public void fly() {
        throw new UnsupportedOperationException("Pinguine fliegen nicht");
    }
}
```

✅ **Besser:** Die Hierarchie nach **Verhalten** modellieren:

```java
public interface Shape { int area(); }
public record Rectangle(int width, int height) implements Shape { … }
public record Square(int side) implements Shape { … }

public interface Bird { void eat(); }
public interface FlyingBird extends Bird { void fly(); }
public class Sparrow implements FlyingBird { … }
public class Penguin implements Bird { … }     // muss nicht fliegen können
```

**Warnsignale:**
- Überschriebene Methoden werfen `UnsupportedOperationException` oder tun gar nichts
- Client-Code prüft mit `instanceof`, um Sonderfälle von Unterklassen abzufangen
- Unterklassen ignorieren Parameter oder ändern die Bedeutung von Methoden

---

#### I – Interface Segregation Principle (ISP)

> **Clients sollen nicht gezwungen werden, von Methoden abzuhängen, die sie nicht benutzen.**

Lieber mehrere **kleine, rollenbezogene** Interfaces als ein großes „fettes“ Interface.

❌ **Verstoß:**

```java
public interface Machine {
    void print(Document d);
    void scan(Document d);
    void fax(Document d);
    void staple(Document d);
}

public class SimplePrinter implements Machine {
    public void print(Document d) { … }
    public void scan(Document d)   { throw new UnsupportedOperationException(); }
    public void fax(Document d)    { throw new UnsupportedOperationException(); }
    public void staple(Document d) { throw new UnsupportedOperationException(); }
}
```

Der einfache Drucker muss Methoden „implementieren“, die er nicht kann, und verletzt damit nebenbei auch das LSP.

✅ **Besser:**

```java
public interface Printer { void print(Document d); }
public interface Scanner { void scan(Document d); }
public interface Fax     { void fax(Document d); }

public class SimplePrinter implements Printer { … }

public class OfficeAllInOne implements Printer, Scanner, Fax { … }

// Ein Client, der nur drucken will, hängt nur von Printer ab:
public class ReportService {
    private final Printer printer;
    public ReportService(Printer printer) { this.printer = printer; }
}
```

**Vorteile:** weniger Kopplung, kleinere Mocks in Tests, Änderungen an `Fax` betreffen keine Druck-Clients.

**Warnsignale:**
- Leere Methodenrümpfe oder `UnsupportedOperationException` in Implementierungen
- Interfaces mit sehr vielen Methoden
- Mocks in Tests, bei denen 90 % der Methoden ungenutzt bleiben

---

#### D – Dependency Inversion Principle (DIP)

> **1. High-Level-Module sollen nicht von Low-Level-Modulen abhängen. Beide sollen von Abstraktionen abhängen.**
> **2. Abstraktionen sollen nicht von Details abhängen, sondern Details von Abstraktionen.**

**High-Level** = Geschäftslogik (z. B. „Bestellung abschließen“)
**Low-Level** = technische Details (z. B. MySQL, SMTP, Dateisystem)

Die Geschäftslogik ist das Wertvolle und Stabile, sie soll nicht davon abhängen, welche Datenbank gerade verwendet wird.

❌ **Verstoß:**

```java
public class OrderService {
    private final MySqlOrderRepository repo = new MySqlOrderRepository();  // fest verdrahtet
    private final SmtpMailer mailer = new SmtpMailer("smtp.firma.at");     // fest verdrahtet

    public void placeOrder(Order order) {
        repo.save(order);
        mailer.send(order.customerEmail(), "Danke für Ihre Bestellung");
    }
}
```

Probleme: Ein Datenbankwechsel erzwingt eine Änderung am `OrderService`. Ein Unit-Test ohne echte DB und echten Mailserver ist unmöglich.

✅ **Besser:**

```java
// Abstraktionen gehören zur Geschäftslogik
public interface OrderRepository { void save(Order order); }
public interface Notifier        { void notify(String to, String message); }

// High-Level-Modul hängt nur von Abstraktionen ab
public class OrderService {
    private final OrderRepository repo;
    private final Notifier notifier;

    public OrderService(OrderRepository repo, Notifier notifier) {   // Dependency Injection
        this.repo = repo;
        this.notifier = notifier;
    }

    public void placeOrder(Order order) {
        repo.save(order);
        notifier.notify(order.customerEmail(), "Danke für Ihre Bestellung");
    }
}

// Low-Level-Details implementieren die Abstraktionen
public class MySqlOrderRepository implements OrderRepository { … }
public class SmtpNotifier implements Notifier { … }

// Im Test:
OrderService service = new OrderService(new InMemoryOrderRepository(), new FakeNotifier());
```

**Abhängigkeitsrichtung:**

```mermaid
flowchart LR
    subgraph Vorher
        A1[OrderService] --> B1[MySqlOrderRepository]
    end
    subgraph Nachher
        A2[OrderService] --> I[«interface»<br/>OrderRepository]
        B2[MySqlOrderRepository] --> I
    end
```

Die Abhängigkeit wird **umgedreht** (*inverted*): Das Detail zeigt auf die Abstraktion, nicht umgekehrt.

> **Abgrenzung:**
> - **Dependency Inversion** = das *Prinzip* (von Abstraktionen abhängen)
> - **Dependency Injection** = eine *Technik*, um es umzusetzen (Abhängigkeiten von außen übergeben)
> - **IoC-Container** (Spring, .NET DI) = ein *Werkzeug*, das die Injection automatisiert

**Warnsignale:**
- `new` für Services und Infrastruktur mitten in der Geschäftslogik
- Statische Aufrufe wie `Database.getInstance()` (siehe Singleton-Kritik)
- Unit-Tests brauchen eine echte Datenbank oder das Netzwerk

---

### 3.2 Programmiere gegen Schnittstellen, nicht gegen Implementierungen

> **Variablen, Parameter und Rückgabewerte sollen den allgemeinsten sinnvollen Typ verwenden.**

Damit hängt der Code nur vom **Was** ab (welche Operationen gibt es?), nicht vom **Wie** (wie sind sie implementiert?).

❌ **Schlecht:**

```java
public ArrayList<Customer> findActive(HashMap<String, Customer> all) {
    ArrayList<Customer> result = new ArrayList<>();
    …
    return result;
}
```

Wer die Methode aufruft, *muss* eine `HashMap` übergeben und bekommt eine `ArrayList`. Ein späterer Wechsel auf `LinkedHashMap` oder eine unveränderliche Liste bricht alle Aufrufer.

✅ **Besser:**

```java
public List<Customer> findActive(Map<String, Customer> all) {
    List<Customer> result = new ArrayList<>();   // konkrete Klasse nur bei der Erzeugung
    …
    return result;
}
```

**Merke:** Die konkrete Klasse taucht idealerweise **nur an einer Stelle** auf, nämlich bei `new` (oder in einer Factory).

**Bezug zu Patterns:** Fast alle Patterns basieren darauf. Strategy, Observer und Factory funktionieren nur, weil der Client ausschließlich das Interface kennt.

---

### 3.3 Komposition vor Vererbung (Composition over Inheritance)

> **Verhalten lieber durch das Zusammensetzen von Objekten („hat ein“) wiederverwenden als durch Vererbung („ist ein“).**

**Probleme der Vererbung:**
- **Starr:** zur Compile-Zeit festgelegt, zur Laufzeit nicht änderbar
- **Enge Kopplung:** Unterklassen hängen von Implementierungsdetails der Oberklasse ab („Fragile Base Class Problem“)
- **Klassenexplosion:** Kombinationen von Merkmalen führen zu exponentiell vielen Unterklassen
- **Einfachvererbung:** In Java/C# kann man nur von einer Klasse erben

❌ **Klassenexplosion durch Vererbung:**

```java
class Duck { … }
class FlyingQuackingDuck extends Duck { … }
class FlyingSqueakingDuck extends Duck { … }
class NonFlyingQuackingDuck extends Duck { … }
class NonFlyingSqueakingDuck extends Duck { … }
class NonFlyingSilentDuck extends Duck { … }
// 3 Flugarten × 3 Laute = 9 Klassen, bei 4 × 4 schon 16 …
```

✅ **Komposition:**

```java
public interface FlyBehavior   { void fly(); }
public interface QuackBehavior { void quack(); }

public class Duck {
    private FlyBehavior flyBehavior;
    private QuackBehavior quackBehavior;

    public Duck(FlyBehavior fly, QuackBehavior quack) {
        this.flyBehavior = fly;
        this.quackBehavior = quack;
    }

    public void performFly()   { flyBehavior.fly(); }
    public void performQuack() { quackBehavior.quack(); }

    public void setFlyBehavior(FlyBehavior fb) { this.flyBehavior = fb; }  // zur Laufzeit änderbar!
}

Duck mallard    = new Duck(new FlyWithWings(), new Quack());
Duck rubberDuck = new Duck(new NoFly(),        new Squeak());
```

3 + 3 = **6 kleine Klassen** statt 9 Unterklassen, und alle Kombinationen sind möglich.

**Wann ist Vererbung trotzdem richtig?**
- Echte „ist ein“-Beziehung, die das **LSP** erfüllt
- Die Hierarchie ist flach und stabil
- Framework-Vorgaben (z. B. `extends Exception`)

**Bezug zu Patterns:** Strategy (siehe Beispiel), Decorator, Composite, Bridge.

---

### 3.4 Kapsle, was sich ändert (Encapsulate What Varies)

> **Identifiziere die Teile der Anwendung, die sich ändern, und trenne sie von denen, die gleich bleiben.**

Das ist vielleicht das grundlegendste aller Entwurfsprinzipien, und die Idee hinter fast jedem Pattern.

**Vorgehen:**
1. Frage: *Was wird sich voraussichtlich ändern?* (Regeln, Formate, Anbieter, Algorithmen …)
2. Verpacke genau diesen Teil hinter eine Schnittstelle.
3. Der stabile Rest arbeitet nur mit der Schnittstelle.

**Beispiel – Steuerberechnung:**

```java
// Stabil: Ablauf eines Bestellabschlusses
public class Checkout {
    private final TaxPolicy taxPolicy;   // variabel -> gekapselt

    public Checkout(TaxPolicy taxPolicy) { this.taxPolicy = taxPolicy; }

    public Money total(Cart cart) {
        Money net = cart.netSum();
        return net.plus(taxPolicy.taxFor(net, cart.deliveryCountry()));
    }
}

// Variabel: Steuerregeln je Land, ändern sich regelmäßig
public interface TaxPolicy { Money taxFor(Money net, Country country); }
public class AustrianTax implements TaxPolicy { … }   // 20 % / 10 % / 13 %
public class GermanTax   implements TaxPolicy { … }   // 19 % / 7 %
```

Ändert sich der Steuersatz, wird **nur** die betroffene `TaxPolicy`-Klasse angepasst.

| Was variiert? | Gekapselt durch |
|---------------|-----------------|
| Algorithmus | Strategy |
| Welche Klasse erzeugt wird | Factory |
| Wer benachrichtigt wird | Observer |
| Zustandsabhängiges Verhalten | State |
| Schnittstelle eines Fremdsystems | Adapter |

---

### 3.5 Lose Kopplung, hohe Kohäsion

Zwei Seiten einer Medaille:

| | **Kopplung** (Coupling) | **Kohäsion** (Cohesion) |
|---|---|---|
| **Misst** | wie stark Module **voneinander** abhängen | wie stark die Teile **innerhalb** eines Moduls zusammengehören |
| **Ziel** | **lose** (gering) | **hoch** |
| **Analogie** | Steckdose: Geräte sind austauschbar, ohne die Wand aufzustemmen | Werkzeugkasten: Schrauben bei den Schrauben, nicht zwischen den Lebensmitteln |

#### Kopplung

❌ **Enge Kopplung:** Klassen greifen in die Interna anderer Klassen.

```java
// Kettenaufruf – kennt die interne Struktur von drei Klassen
String city = order.getCustomer().getAddress().getCity().toUpperCase();
```

Ändert sich die Struktur von `Customer` oder `Address`, bricht dieser Code.

✅ **Lose Kopplung:**

```java
String city = order.deliveryCity();   // Order kapselt den Weg dorthin
```

Dahinter steht das **Gesetz von Demeter** („Sprich nur mit deinen direkten Freunden“): Ein Objekt soll nur Methoden von sich selbst, seinen Feldern, Parametern und selbst erzeugten Objekten aufrufen.

**Typische Ursachen enger Kopplung:** konkrete Klassen statt Interfaces, `new` überall, globale Zustände/Singletons, öffentliche Felder, lange Aufrufketten.

#### Kohäsion

❌ **Geringe Kohäsion:**

```java
public class Utils {
    public static String formatDate(LocalDate d) { … }
    public static double calculateVat(double net) { … }
    public static void sendSlackMessage(String msg) { … }
    public static boolean isValidIban(String iban) { … }
}
```

Die Methoden haben nichts miteinander zu tun.

✅ **Hohe Kohäsion:**

```java
public class Iban {
    private final String value;
    public Iban(String value) { if (!isValid(value)) throw …; this.value = value; }
    private static boolean isValid(String v) { … }
    public String countryCode() { … }
    public String formatted() { … }
}
```

Alles in `Iban` dreht sich um IBANs: Daten und Verhalten gehören zusammen.

> **Merke:** Hohe Kohäsion führt meist automatisch zu loser Kopplung, weil zusammengehörige Dinge nicht über viele Klassen verstreut sind.

---

### 3.6 DRY – Don't Repeat Yourself

> **Jedes Stück Wissen muss eine einzige, eindeutige, maßgebliche Repräsentation im System haben.** *(Hunt & Thomas, „The Pragmatic Programmer“)*

DRY bezieht sich auf **Wissen**, nicht bloß auf identisch aussehenden Code.

❌ **Verstoß:** Die Regel „Mindestalter 18“ steht an drei Stellen.

```java
// RegistrationController
if (user.age() < 18) throw new ValidationException("Zu jung");

// OrderService
if (customer.age() < 18) return false;

// Frontend (JavaScript)
if (age < 18) showError();
```

Ändert sich die Regel auf 16, wird garantiert eine Stelle vergessen.

✅ **Besser:**

```java
public final class AgePolicy {
    public static final int MINIMUM_AGE = 18;
    public static boolean isAdult(int age) { return age >= MINIMUM_AGE; }
}
```

Das Frontend bekommt den Wert z. B. über eine API oder eine gemeinsame Konfiguration.

**⚠ Vorsicht vor falschem DRY:** Zwei Codestellen, die *zufällig gleich aussehen*, aber **fachlich unterschiedliche Gründe** haben, sollten **nicht** zusammengelegt werden.

```java
// Sehen gleich aus, sind aber unabhängige Regeln:
double shippingDiscount = amount * 0.1;   // Marketing-Entscheidung
double employeeDiscount = amount * 0.1;   // Betriebsvereinbarung
```

Fasst man beide zu `applyTenPercent()` zusammen, koppelt man zwei Dinge, die sich unabhängig voneinander ändern werden. Faustregel: **„Rule of Three“**: erst beim dritten Auftreten abstrahieren, und nur wenn es wirklich dasselbe Wissen ist.

---

### 3.7 KISS – Keep It Simple, Stupid

> **Die einfachste Lösung, die das Problem korrekt löst, ist meist die beste.**

Einfacher Code ist leichter zu lesen, zu testen, zu ändern und hat weniger Fehler. Code wird **viel öfter gelesen als geschrieben**.

❌ **Unnötig komplex:**

```java
public boolean isEven(int n) {
    return IntStream.rangeClosed(0, Math.abs(n))
                    .filter(i -> i % 2 == 0)
                    .boxed()
                    .collect(Collectors.toSet())
                    .contains(Math.abs(n));
}
```

✅ **Einfach:**

```java
public boolean isEven(int n) {
    return n % 2 == 0;
}
```

**Realistischeres Beispiel:** Für eine Anwendung mit **zwei** festen Exportformaten wird eine Plugin-Architektur mit Factory, Registry, Reflection und Konfigurationsdatei gebaut. Ein einfaches `if` hätte gereicht.

**Typische KISS-Verstöße:**
- Patterns ohne konkreten Bedarf („Pattern-itis“)
- Clevere Einzeiler, die niemand versteht
- Eigene Frameworks statt Standardlösungen
- Tiefe Vererbungshierarchien und viele Abstraktionsebenen

> **Einfach ≠ simpel.** Eine einfache Lösung für ein komplexes Problem zu finden, ist oft die anspruchsvollste Arbeit.

---

### 3.8 YAGNI – You Aren't Gonna Need It

> **Implementiere Funktionalität erst, wenn sie tatsächlich gebraucht wird, nicht weil sie vielleicht irgendwann gebraucht werden könnte.** *(aus Extreme Programming)*

**Warum?**
- Vorausgeplante Features werden oft **nie** gebraucht, oder anders als gedacht.
- Jede Zeile Code muss gewartet, getestet und verstanden werden.
- Spekulative Abstraktionen machen echte, spätere Änderungen oft *schwerer*.

❌ **Verstoß:**

```java
public interface UserRepository { … }
public interface UserRepositoryFactory { … }
public class UserRepositoryFactoryProvider { … }
public class MultiTenantShardedUserRepository implements UserRepository { … }
// … für eine interne App mit 30 Nutzern und einer Datenbank,
// "falls wir mal Mandantenfähigkeit brauchen"
```

✅ **YAGNI-konform:**

```java
public class UserRepository {
    public User findById(long id) { … }
    public void save(User user) { … }
}
```

Kommt die Mandantenfähigkeit wirklich, wird **dann** refaktoriert, mit dem Wissen über die echten Anforderungen.

**YAGNI heißt nicht:**
- schlechten oder unstrukturierten Code schreiben
- auf Tests, sauberes Design oder Sicherheit verzichten
- offensichtliche, kurzfristige Anforderungen ignorieren

YAGNI funktioniert nur zusammen mit **sauberem Code und guten Tests**, denn die machen spätere Erweiterungen günstig.

---

### 3.9 Spannungsfelder zwischen den Prinzipien

Prinzipien sind **Leitlinien, keine Gesetze**. Manchmal widersprechen sie sich, dann ist Abwägung gefragt:

| Spannung | Abwägung |
|----------|----------|
| **OCP ↔ YAGNI** | OCP verlangt Erweiterungspunkte, YAGNI warnt vor Vorratsbau. → Erweiterungspunkte erst einbauen, wenn die **zweite** Variante tatsächlich kommt. |
| **DRY ↔ KISS** | Jede Duplikation zu entfernen, erzeugt manchmal komplizierte Abstraktionen. → Etwas Duplikation ist besser als die falsche Abstraktion. |
| **SRP ↔ KISS** | Zu feine Zerlegung führt zu Dutzenden Mini-Klassen. → Aufteilen, wenn sich Teile **tatsächlich unabhängig** ändern. |
| **DIP ↔ KISS** | Für jede Klasse ein Interface ist Overkill. → Interfaces dort, wo es echte Austauschbarkeit gibt oder Tests es brauchen. |

> **Die übergeordnete Frage lautet immer:** *Macht diese Entscheidung den Code leichter verständlich und leichter änderbar?*

---

### 3.10 Welches Prinzip steckt in welchem Pattern?

| Pattern | Wichtigste Prinzipien |
|---------|----------------------|
| **Observer** | Lose Kopplung, Open/Closed, Dependency Inversion, Programmiere gegen Schnittstellen |
| **Strategy** | Kapsle, was sich ändert; Komposition vor Vererbung; Open/Closed; Single Responsibility |
| **Factory** | Dependency Inversion, Single Responsibility, Open/Closed (Factory Method), Programmiere gegen Schnittstellen |
| **Singleton** | Kontrollierte Instanziierung; **verletzt** jedoch oft SRP, DIP und lose Kopplung |

---


## 4. Observer Pattern

**Kategorie:** Verhaltensmuster
**Auch bekannt als:** Publish/Subscribe, Listener, Beobachter

### Problem

Ein Objekt (das **Subject**) ändert seinen Zustand, und **mehrere andere Objekte** sollen automatisch darüber informiert werden. Das Subject soll dabei aber **nicht wissen müssen, wer** diese Objekte sind.

**Alltagsbeispiel:** Ein YouTube-Kanal benachrichtigt alle Abonnenten über ein neues Video. Der Kanal kennt nur „Abonnenten“, nicht deren Details.

### Lösung

- Das **Subject** verwaltet eine Liste von **Observern** und bietet `attach()` / `detach()` an.
- Bei einer Zustandsänderung ruft das Subject bei jedem Observer `update()` auf.
- Observer implementieren ein gemeinsames Interface.

### UML

```mermaid
classDiagram
    class Subject {
        <<interface>>
        +attach(Observer o)
        +detach(Observer o)
        +notifyObservers()
    }
    class Observer {
        <<interface>>
        +update(double temperature)
    }
    class WeatherStation {
        -List~Observer~ observers
        -double temperature
        +setTemperature(double t)
    }
    class PhoneDisplay
    class HeatingControl

    Subject <|.. WeatherStation
    Observer <|.. PhoneDisplay
    Observer <|.. HeatingControl
    WeatherStation o--> Observer : benachrichtigt
```

### Codebeispiel (Java)

```java
// Observer-Schnittstelle
public interface Observer {
    void update(double temperature);
}

// Subject-Schnittstelle
public interface Subject {
    void attach(Observer o);
    void detach(Observer o);
    void notifyObservers();
}

// Konkretes Subject
public class WeatherStation implements Subject {
    private final List<Observer> observers = new ArrayList<>();
    private double temperature;

    @Override public void attach(Observer o) { observers.add(o); }
    @Override public void detach(Observer o) { observers.remove(o); }

    @Override
    public void notifyObservers() {
        for (Observer o : observers) {
            o.update(temperature);
        }
    }

    public void setTemperature(double temperature) {
        this.temperature = temperature;
        notifyObservers();          // Zustandsänderung -> alle informieren
    }
}

// Konkrete Observer
public class PhoneDisplay implements Observer {
    @Override
    public void update(double temperature) {
        System.out.println("Handy: Aktuell " + temperature + " °C");
    }
}

public class HeatingControl implements Observer {
    @Override
    public void update(double temperature) {
        if (temperature < 19) System.out.println("Heizung: EIN");
        else                  System.out.println("Heizung: AUS");
    }
}

// Verwendung
WeatherStation station = new WeatherStation();
station.attach(new PhoneDisplay());
station.attach(new HeatingControl());
station.setTemperature(17.5);
// Handy: Aktuell 17.5 °C
// Heizung: EIN
```

### Push- vs. Pull-Modell

| Modell | Beschreibung |
|--------|--------------|
| **Push** | Das Subject übergibt die Daten direkt an `update(data)` (wie oben). |
| **Pull** | Das Subject ruft nur `update()` auf; der Observer holt sich die Daten selbst über Getter. |

### Praxisbeispiele

- Event-Listener in GUIs (Button-Klick → `ActionListener`, `addEventListener` in JavaScript)
- Reaktive Programmierung (RxJava, RxJS, Kotlin Flow)
- Model-View-Controller: Das Model informiert die Views
- Message-Broker / Pub-Sub-Systeme (Kafka, MQTT) als verteilte Variante

### Vor- und Nachteile

| ✅ Vorteile | ❌ Nachteile |
|-----------|-------------|
| Lose Kopplung zwischen Subject und Observern | Reihenfolge der Benachrichtigung ist nicht garantiert |
| Neue Observer ohne Änderung des Subjects (Open/Closed) | **Memory Leaks**, wenn Observer nicht abgemeldet werden („Lapsed Listener“) |
| Beziehungen zur Laufzeit änderbar | Kaskaden von Updates schwer nachvollziehbar und zu debuggen |
| Unterstützt Broadcast-Kommunikation | Bei vielen Observern ggf. Performance-Probleme |

### Wann einsetzen?

- ✔ Eine Änderung soll **beliebig viele, unbekannte** Empfänger erreichen.
- ✔ Komponenten sollen unabhängig voneinander entwickelt werden.
- ✘ Nur ein einziger, fester Empfänger existiert → direkter Methodenaufruf genügt.

---

## 5. Strategy Pattern

**Kategorie:** Verhaltensmuster
**Auch bekannt als:** Policy

### Problem

Eine Aufgabe kann auf **verschiedene Arten** erledigt werden (z. B. Sortieren, Rabattberechnung, Bezahlung). Werden alle Varianten mit `if/else` oder `switch` in eine Klasse geschrieben, wächst diese unkontrolliert und muss bei jeder neuen Variante geändert werden.

**Alltagsbeispiel:** Ein Navigationssystem berechnet eine Route – mit dem Auto, zu Fuß oder mit dem Fahrrad. Das Ziel bleibt gleich, nur die Strategie ändert sich.

### ❌ Ohne Pattern

```java
public double calculatePrice(double price, String customerType) {
    if (customerType.equals("REGULAR"))  return price;
    else if (customerType.equals("VIP"))     return price * 0.8;
    else if (customerType.equals("STUDENT")) return price * 0.9;
    // jede neue Kundengruppe = Änderung dieser Methode
    throw new IllegalArgumentException();
}
```

### Lösung

- Jede Variante (Algorithmus) wird in eine **eigene Klasse** ausgelagert.
- Alle Varianten implementieren ein **gemeinsames Interface**.
- Der **Kontext** hält eine Referenz auf die Strategie und delegiert an sie. Die Strategie kann zur Laufzeit gewechselt werden.

### UML

```mermaid
classDiagram
    class ShoppingCart {
        -DiscountStrategy strategy
        +setStrategy(DiscountStrategy s)
        +checkout(double amount) double
    }
    class DiscountStrategy {
        <<interface>>
        +apply(double amount) double
    }
    class NoDiscount
    class VipDiscount
    class StudentDiscount

    ShoppingCart o--> DiscountStrategy
    DiscountStrategy <|.. NoDiscount
    DiscountStrategy <|.. VipDiscount
    DiscountStrategy <|.. StudentDiscount
```

### Codebeispiel (Java)

```java
// Strategie-Schnittstelle
public interface DiscountStrategy {
    double apply(double amount);
}

// Konkrete Strategien
public class NoDiscount implements DiscountStrategy {
    public double apply(double amount) { return amount; }
}

public class VipDiscount implements DiscountStrategy {
    public double apply(double amount) { return amount * 0.8; }
}

public class StudentDiscount implements DiscountStrategy {
    public double apply(double amount) { return amount * 0.9; }
}

// Kontext
public class ShoppingCart {
    private DiscountStrategy strategy = new NoDiscount();

    public void setStrategy(DiscountStrategy strategy) {
        this.strategy = strategy;
    }

    public double checkout(double amount) {
        return strategy.apply(amount);   // Delegation
    }
}

// Verwendung
ShoppingCart cart = new ShoppingCart();
cart.setStrategy(new VipDiscount());
System.out.println(cart.checkout(100)); // 80.0
```

### Moderne Variante mit Lambdas

Da `DiscountStrategy` nur eine Methode hat, ist sie ein *funktionales Interface*:

```java
cart.setStrategy(amount -> amount * 0.5);   // Black-Friday-Rabatt ohne eigene Klasse
```

### Praxisbeispiele

- `Comparator` in Java (`list.sort(Comparator.comparing(Person::getName))`)
- Zahlungsarten im Webshop (Kreditkarte, PayPal, Rechnung)
- Kompressionsverfahren (ZIP, RAR, 7z)
- Validierungs-, Routing- oder Preisregeln

### Vor- und Nachteile

| ✅ Vorteile | ❌ Nachteile |
|-----------|-------------|
| Eliminiert lange `if/else`- bzw. `switch`-Ketten | Mehr Klassen |
| Neue Strategien ohne Änderung des Kontexts (Open/Closed) | Der Client muss die Strategien kennen, um die richtige zu wählen |
| Algorithmen einzeln testbar | Bei sehr wenigen, stabilen Varianten Overengineering |
| Austausch zur Laufzeit möglich | Kommunikationsaufwand, falls Strategien unterschiedliche Daten benötigen |

### Wann einsetzen?

- ✔ Es gibt **mehrere austauschbare Algorithmen** für dieselbe Aufgabe.
- ✔ Das Verhalten soll **zur Laufzeit** gewählt werden.
- ✘ Es gibt nur zwei Varianten, die sich nie ändern → ein einfaches `if` genügt.

---

## 6. Factory Pattern

**Kategorie:** Erzeugungsmuster

### Problem

Code erzeugt Objekte direkt mit `new`. Dadurch ist er **fest an konkrete Klassen gebunden**. Soll später eine andere Klasse verwendet werden, müssen alle Stellen mit `new` geändert werden.

**Alltagsbeispiel:** In einer Pizzeria bestellt man „eine Margherita“ – man backt sie nicht selbst. Die Küche (Factory) weiß, wie sie hergestellt wird.

### Drei Varianten im Überblick

| Variante | Beschreibung | GoF-Pattern? |
|----------|--------------|--------------|
| **Simple Factory** | Eine Klasse mit einer Methode, die je nach Parameter das passende Objekt erzeugt. | Nein (Idiom) |
| **Factory Method** | Eine Methode in einer Oberklasse, die von **Unterklassen überschrieben** wird, um zu bestimmen, welches Objekt erzeugt wird. | Ja |
| **Abstract Factory** | Eine Schnittstelle zur Erzeugung **ganzer Familien** zusammengehöriger Objekte. | Ja |

### 6.1 Simple Factory

```java
public interface Notification {
    void send(String message);
}

public class EmailNotification implements Notification {
    public void send(String message) { System.out.println("E-Mail: " + message); }
}

public class SmsNotification implements Notification {
    public void send(String message) { System.out.println("SMS: " + message); }
}

public class PushNotification implements Notification {
    public void send(String message) { System.out.println("Push: " + message); }
}

// Simple Factory
public class NotificationFactory {
    public static Notification create(String channel) {
        return switch (channel) {
            case "EMAIL" -> new EmailNotification();
            case "SMS"   -> new SmsNotification();
            case "PUSH"  -> new PushNotification();
            default -> throw new IllegalArgumentException("Unbekannt: " + channel);
        };
    }
}

// Verwendung – der Client kennt nur das Interface
Notification n = NotificationFactory.create("SMS");
n.send("Ihr Paket ist unterwegs");
```

### 6.2 Factory Method (GoF)

#### UML

```mermaid
classDiagram
    class Logistics {
        <<abstract>>
        +planDelivery()
        #createTransport()* Transport
    }
    class RoadLogistics {
        #createTransport() Transport
    }
    class SeaLogistics {
        #createTransport() Transport
    }
    class Transport {
        <<interface>>
        +deliver()
    }
    class Truck
    class Ship

    Logistics <|-- RoadLogistics
    Logistics <|-- SeaLogistics
    Transport <|.. Truck
    Transport <|.. Ship
    Logistics ..> Transport : erzeugt
```

#### Code

```java
public interface Transport {
    void deliver();
}

public class Truck implements Transport {
    public void deliver() { System.out.println("Lieferung per LKW auf der Straße"); }
}

public class Ship implements Transport {
    public void deliver() { System.out.println("Lieferung per Schiff im Container"); }
}

// Creator mit Factory Method
public abstract class Logistics {

    // Die Factory Method – Unterklassen entscheiden, WAS erzeugt wird
    protected abstract Transport createTransport();

    // Geschäftslogik nutzt nur die Abstraktion
    public void planDelivery() {
        Transport t = createTransport();
        t.deliver();
    }
}

public class RoadLogistics extends Logistics {
    protected Transport createTransport() { return new Truck(); }
}

public class SeaLogistics extends Logistics {
    protected Transport createTransport() { return new Ship(); }
}

// Verwendung
Logistics logistics = new SeaLogistics();
logistics.planDelivery();   // Lieferung per Schiff im Container
```

### 6.3 Abstract Factory (kurz)

Erzeugt **zusammengehörige Objektfamilien**, z. B. GUI-Elemente für verschiedene Betriebssysteme:

```java
public interface GuiFactory {
    Button createButton();
    Checkbox createCheckbox();
}

public class WindowsFactory implements GuiFactory { /* Windows-Button, Windows-Checkbox */ }
public class MacFactory     implements GuiFactory { /* Mac-Button, Mac-Checkbox */ }
```

So ist garantiert, dass niemals ein Windows-Button mit einer Mac-Checkbox kombiniert wird.

### Praxisbeispiele

- `Calendar.getInstance()`, `List.of(…)`, `NumberFormat.getCurrencyInstance()` in Java
- `DocumentBuilderFactory` (XML-Parser)
- Datenbanktreiber/Verbindungen je nach Konfiguration
- Dependency-Injection-Container (Spring, .NET DI) als „Super-Factory“

### Vor- und Nachteile

| ✅ Vorteile | ❌ Nachteile |
|-----------|-------------|
| Client ist von konkreten Klassen entkoppelt (Dependency Inversion) | Zusätzliche Klassen und Abstraktionsebenen |
| Erzeugungslogik an **einer** Stelle (Single Responsibility) | Factory Method kann zu parallelen Vererbungshierarchien führen |
| Neue Produkte leicht ergänzbar (Open/Closed – bei Factory Method) | Simple Factory mit `switch` verletzt Open/Closed |
| Erleichtert Tests (Mock-Objekte einschleusen) | Bei nur einem Produkttyp unnötig |

### Wann einsetzen?

- ✔ Der genaue Typ des Objekts steht erst **zur Laufzeit** fest.
- ✔ Die Objekterzeugung ist **komplex** oder soll zentral gesteuert werden.
- ✔ Bibliotheken/Frameworks sollen von Nutzern **erweiterbar** sein.
- ✘ Es gibt nur eine Implementierung, die sich nicht ändern wird.

---

## 7. Singleton Pattern

**Kategorie:** Erzeugungsmuster

### Problem

Von einer Klasse soll es **genau eine Instanz** geben, und diese soll **global zugänglich** sein.

**Alltagsbeispiel:** Ein Land hat genau eine Regierung. Wer „die Regierung“ anspricht, meint immer dieselbe.

**Typische Kandidaten:** Konfiguration, Logger, Verbindungspool, Cache, Hardware-Zugriff (z. B. Druckerwarteschlange).

### Lösung

1. **Privater Konstruktor** – niemand außerhalb kann `new` aufrufen.
2. **Statisches Feld**, das die einzige Instanz hält.
3. **Statische Zugriffsmethode** `getInstance()`, die diese Instanz liefert.

### UML

```mermaid
classDiagram
    class Configuration {
        -static Configuration instance
        -Map~String,String~ settings
        -Configuration()
        +static getInstance() Configuration
        +get(String key) String
    }
```

### Variante 1: Eager Initialization (einfach und thread-sicher)

```java
public class Configuration {
    private static final Configuration INSTANCE = new Configuration();

    private Configuration() { /* Konfiguration laden */ }

    public static Configuration getInstance() {
        return INSTANCE;
    }
}
```

*Nachteil:* Die Instanz wird beim Laden der Klasse erzeugt, auch wenn sie nie benötigt wird.

### Variante 2: Lazy Initialization – ⚠ NICHT thread-sicher

```java
public class Configuration {
    private static Configuration instance;

    private Configuration() { }

    public static Configuration getInstance() {
        if (instance == null) {              // Zwei Threads können gleichzeitig hier sein!
            instance = new Configuration();
        }
        return instance;
    }
}
```

### Variante 3: Double-Checked Locking (thread-sicher, lazy)

```java
public class Configuration {
    private static volatile Configuration instance;   // volatile ist entscheidend!

    private Configuration() { }

    public static Configuration getInstance() {
        if (instance == null) {
            synchronized (Configuration.class) {
                if (instance == null) {
                    instance = new Configuration();
                }
            }
        }
        return instance;
    }
}
```

### Variante 4: Initialization-on-demand Holder (empfohlen)

```java
public class Configuration {
    private Configuration() { }

    private static class Holder {
        private static final Configuration INSTANCE = new Configuration();
    }

    public static Configuration getInstance() {
        return Holder.INSTANCE;   // Holder wird erst beim ersten Aufruf geladen
    }
}
```

### Variante 5: Enum-Singleton (von Joshua Bloch empfohlen)

```java
public enum Configuration {
    INSTANCE;

    public String get(String key) { /* … */ return null; }
}

// Verwendung
Configuration.INSTANCE.get("db.url");
```

Thread-sicher, schützt vor Reflection und Serialisierungsproblemen.

### Kritik: Singleton als „Anti-Pattern“?

Das Singleton ist das **umstrittenste** der klassischen Patterns:

| Problem | Erklärung |
|---------|-----------|
| **Globaler Zustand** | Im Grunde eine globale Variable mit allen bekannten Nachteilen. |
| **Versteckte Abhängigkeiten** | `Configuration.getInstance()` mitten im Code – die Abhängigkeit ist von außen nicht sichtbar. |
| **Schlecht testbar** | Lässt sich kaum durch ein Mock-Objekt ersetzen; Zustand „überlebt“ zwischen Tests. |
| **Verletzt SRP** | Die Klasse ist für ihre Aufgabe **und** für die Kontrolle ihrer Instanzen zuständig. |
| **Nebenläufigkeit** | Falsch implementiert entstehen Race Conditions. |
| **Enge Kopplung** | Aufrufer sind fest an die konkrete Klasse gebunden. |

### Moderne Alternative: Dependency Injection

Statt die Klasse selbst für ihre Einzigartigkeit sorgen zu lassen, verwaltet ein **DI-Container** die Lebensdauer:

```java
@Service            // Spring erzeugt standardmäßig genau eine Instanz (Scope "singleton")
public class ConfigurationService { … }

public class OrderService {
    private final ConfigurationService config;

    public OrderService(ConfigurationService config) {   // Abhängigkeit sichtbar & austauschbar
        this.config = config;
    }
}
```

→ Gleicher Effekt (eine Instanz), aber **testbar und lose gekoppelt**.

### Vor- und Nachteile

| ✅ Vorteile | ❌ Nachteile |
|-----------|-------------|
| Garantiert genau eine Instanz | Globaler Zustand, versteckte Abhängigkeiten |
| Globaler Zugriffspunkt | Erschwert Unit-Tests |
| Lazy Initialization möglich (spart Ressourcen) | Thread-Sicherheit muss beachtet werden |
| Kontrollierter Zugriff auf geteilte Ressourcen | Verletzt Single Responsibility |

### Wann einsetzen?

- ✔ Es darf **technisch** nur eine Instanz geben (z. B. Zugriff auf eine einzelne Hardware-Ressource).
- ✔ Kein DI-Framework vorhanden, und die Ressource ist wirklich global.
- ✘ Nur aus Bequemlichkeit, um Parameter nicht übergeben zu müssen.
- ✘ Wenn ein DI-Container verfügbar ist → dort den Singleton-Scope verwenden.

---

## 8. Die vier Patterns im Vergleich

| | **Observer** | **Strategy** | **Factory** | **Singleton** |
|---|---|---|---|---|
| **Kategorie** | Verhalten | Verhalten | Erzeugung | Erzeugung |
| **Kernidee** | Abhängige automatisch benachrichtigen | Algorithmen austauschbar machen | Objekterzeugung kapseln | Genau eine Instanz sicherstellen |
| **Schlüsselfrage** | „Wer muss Bescheid wissen?“ | „*Wie* soll es gemacht werden?“ | „*Was* soll erzeugt werden?“ | „Darf es mehrere geben?“ |
| **Beziehung** | 1 : n | 1 : 1 (austauschbar) | Erzeuger → Produkt | 1 Instanz |
| **Hauptprinzip** | Lose Kopplung | Kapsle, was sich ändert | Dependency Inversion | Kontrollierte Instanziierung |
| **Typisches Beispiel** | Event-Listener | `Comparator` | `List.of()` | Logger, Konfiguration |
| **Größtes Risiko** | Memory Leaks | Klassenflut | Overengineering | Globaler Zustand |

### Patterns kombinieren

In der Praxis treten Patterns oft gemeinsam auf:

- Eine **Factory** erzeugt die passende **Strategy** anhand einer Konfiguration.
- Die **Factory** selbst ist häufig ein **Singleton**.
- Ein **Observer** reagiert auf ein Ereignis und wählt daraufhin eine **Strategy**.

```java
// Factory liefert Strategy
DiscountStrategy s = DiscountStrategyFactory.forCustomer(customer);
cart.setStrategy(s);
```

---

## 9. Übungsaufgaben

### Übung 1 – Observer: Aktienkurs-Ticker
Implementiere eine Klasse `Stock` (Subject) mit Name und Kurs. Erstelle drei Observer:
- `ConsoleLogger` – gibt jede Kursänderung aus
- `PriceAlert` – meldet sich, wenn der Kurs unter einen Schwellwert fällt
- `Statistics` – berechnet den Durchschnittskurs

*Bonus:* Wie verhinderst du Memory Leaks?

### Übung 2 – Strategy: Versandkosten
Ein Webshop berechnet Versandkosten nach Standard (4,90 €), Express (9,90 €), Abholung (0 €) und „gratis ab 50 € Warenwert“.
1. Schreibe zuerst eine Lösung mit `switch`.
2. Refaktoriere sie zum Strategy Pattern.
3. Ergänze eine neue Versandart „Same Day“. Welche Klassen musstest du ändern?

### Übung 3 – Factory: Dokument-Export
Eine Anwendung exportiert Berichte als PDF, CSV oder Excel.
1. Implementiere eine Simple Factory `ExporterFactory.create(String format)`.
2. Baue sie zu einer Factory Method um.
3. Diskutiere: Wann ist welche Variante sinnvoller?

### Übung 4 – Singleton: Logger
1. Implementiere einen `Logger` als thread-sicheres Singleton (Holder- oder Enum-Variante).
2. Schreibe einen Unit-Test für eine Klasse, die diesen Logger verwendet. Welche Probleme treten auf?
3. Refaktoriere die Lösung mit Constructor Injection.

### Übung 5 – Kombination
Entwirf (UML-Skizze genügt) ein Benachrichtigungssystem, in dem:
- ein Ereignis (Observer) ausgelöst wird,
- eine Factory den passenden Kanal (E-Mail/SMS/Push) erzeugt,
- eine Strategy die Formatierung der Nachricht bestimmt.

---

## 10. Kontrollfragen

1. Was unterscheidet ein Design Pattern von einer Bibliothek oder einem Framework?
2. Nenne die drei Kategorien der GoF-Patterns und je ein Beispiel.
3. Was besagt das Open/Closed Principle, und welches der vier Patterns unterstützt es besonders gut?
4. Warum gilt „Komposition vor Vererbung“? Wo zeigt sich das im Strategy Pattern?
5. Was ist der Unterschied zwischen dem Push- und dem Pull-Modell beim Observer?
6. Welches Problem entsteht, wenn Observer sich nicht abmelden?
7. Wie unterscheiden sich Strategy und eine `if/else`-Kette in Bezug auf Wartbarkeit?
8. Erkläre den Unterschied zwischen Simple Factory, Factory Method und Abstract Factory.
9. Warum ist die einfache Lazy-Initialisierung des Singletons nicht thread-sicher?
10. Wozu dient das Schlüsselwort `volatile` beim Double-Checked Locking?
11. Warum wird das Singleton oft als Anti-Pattern bezeichnet? Welche Alternative gibt es?
12. Wann sollte man **bewusst kein** Pattern einsetzen?

<details>
<summary><strong>Lösungshinweise</strong> (aufklappen)</summary>

1. Ein Pattern ist eine **Idee bzw. Schablone**, kein ausführbarer Code. Bibliotheken und Frameworks sind konkrete Implementierungen (die intern oft Patterns nutzen).
2. Erzeugungsmuster (Singleton), Strukturmuster (Adapter), Verhaltensmuster (Observer).
3. Offen für Erweiterung, geschlossen für Veränderung – besonders Strategy und Observer (neue Klassen statt Änderung bestehender).
4. Vererbung ist starr und zur Compile-Zeit festgelegt; Komposition ist flexibel. Der Kontext *hat eine* Strategie, statt von ihr zu erben.
5. Push: Daten werden mitgeschickt. Pull: Der Observer holt die Daten selbst ab.
6. Das Subject hält Referenzen auf nicht mehr benötigte Objekte → Memory Leak („Lapsed Listener Problem“).
7. Neue Varianten erfordern bei Strategy nur eine neue Klasse; die `if/else`-Kette muss jedes Mal geändert werden.
8. Simple Factory: eine Methode mit Fallunterscheidung. Factory Method: Unterklassen überschreiben die Erzeugungsmethode. Abstract Factory: erzeugt ganze Produktfamilien.
9. Zwei Threads können gleichzeitig `instance == null` prüfen und beide eine Instanz erzeugen.
10. `volatile` verhindert, dass ein anderer Thread ein nur teilweise initialisiertes Objekt sieht (Instruction Reordering).
11. Globaler Zustand, versteckte Abhängigkeiten, schlechte Testbarkeit. Alternative: Dependency Injection mit Singleton-Scope.
12. Wenn das Problem (noch) nicht existiert (YAGNI) oder eine einfache Lösung genügt (KISS).

</details>

---

## 11. Glossar und Literatur

### Glossar

| Begriff | Bedeutung |
|---------|-----------|
| **Abstraktion** | Fokus auf das *Was*, nicht das *Wie* (Interfaces, abstrakte Klassen) |
| **Kohäsion** | Wie stark die Elemente einer Klasse zusammengehören (hoch = gut) |
| **Kopplung** | Wie stark Klassen voneinander abhängen (lose = gut) |
| **Delegation** | Ein Objekt gibt eine Aufgabe an ein anderes Objekt weiter |
| **Dependency Injection** | Abhängigkeiten werden von außen übergeben statt selbst erzeugt |
| **Anti-Pattern** | Häufig verwendete, aber kontraproduktive Lösung |
| **Thread-Sicherheit** | Korrektes Verhalten bei gleichzeitigem Zugriff mehrerer Threads |
| **Lazy Initialization** | Objekt wird erst bei der ersten Verwendung erzeugt |

### Literatur und Quellen

- Gamma, Helm, Johnson, Vlissides: *Design Patterns – Elements of Reusable Object-Oriented Software*, Addison-Wesley, 1994 (deutsch: *Entwurfsmuster*)
- Freeman, Robson: *Head First Design Patterns*, O'Reilly, 2. Auflage 2020 – sehr einsteigerfreundlich
- Robert C. Martin: *Clean Architecture* bzw. *Agile Software Development* – zu SOLID
- Joshua Bloch: *Effective Java*, 3. Auflage – u. a. zum Enum-Singleton
- Online: [refactoring.guru/design-patterns](https://refactoring.guru/design-patterns) – anschauliche Erklärungen in vielen Sprachen

---

*Ende der Schulungsunterlagen*