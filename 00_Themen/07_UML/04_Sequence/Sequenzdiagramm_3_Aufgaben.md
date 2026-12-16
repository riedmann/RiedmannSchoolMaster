# Sprint UML – Sequenzdiagramm: Aufgaben

> **Grundlage:** `Sequenzdiagramm_2_Lernunterlagen.md`
> **Kompetenzen:** siehe `Sequenzdiagramm_1_Themenuebersicht.md`
> **Bilder:** im Ordner `sd_bilder/` neben dieser Datei
> **Konvention:** Antworten auf Deutsch, alle **Bezeichner** (Klassen, Objekte, Methoden, Variablen) auf **Englisch**

**Alle Elemente (Lebenslinie, Akteur, Aktivierungsbalken, synchrone, asynchrone und Antwortnachricht, Selbstaufruf, Erzeugung) und alle Fragmente (`alt`, `opt`, `loop`) müssen in Deinen Diagrammen vorkommen.**

---

## Aufgabe 1 – Theorie

Beantworte die Fragen schriftlich in Deiner `README.md`.

1. Welche Frage beantwortet ein Sequenzdiagramm? Zu welcher Gruppe von UML-Diagrammen gehört es?
2. In welche Richtung verläuft die Zeit im Sequenzdiagramm?
3. Wie beschriftet man eine Lebenslinie für ein Objekt? Was bedeutet `atm: Atm`?
4. Erkläre den Unterschied zwischen **synchroner** und **asynchroner** Nachricht. Wie unterscheiden sich die Pfeile? Nenne je ein Beispiel aus TypeScript.
5. Wie wird eine **Antwortnachricht** gezeichnet, und was steht daran?
6. Was zeigt ein **Aktivierungsbalken**?
7. Wie zeichnet man, dass ein Objekt erst **während** des Ablaufs erzeugt wird?
8. Erkläre den Unterschied zwischen `alt`, `opt` und `loop`. Welches Code-Konstrukt gehört jeweils dazu?
9. Wie hängen Sequenzdiagramm und Klassendiagramm zusammen?

---

## Aufgabe 2 – Diagramm lesen

![Sequenzdiagramm Bestellung](sd_bilder/beispiel_shop.png)

Beantworte zum Diagramm:

1. Welche **Objekte** und welcher **Akteur** sind beteiligt? Zu welchen Klassen gehören die Objekte?
2. Warum steht der Kopf von `item: OrderItem` **tiefer** als die anderen?
3. Wie oft wird `addItem(...)` aufgerufen, wenn der Warenkorb 3 Produkte enthält? Wie viele `OrderItem`-Objekte entstehen?
4. Welche Methoden muss die Klasse `Order` laut Diagramm mindestens haben? Welche davon könnten `private` sein?
5. Was passiert, wenn `payPal` mit `false` antwortet?
6. Welche **Assoziationen** muss es im Klassendiagramm geben, damit dieser Ablauf möglich ist?

---

## Aufgabe 3 – Fehler finden

Das folgende Sequenzdiagramm soll einen **Login** zeigen. Es enthält **mindestens 6 Fehler**.

![Fehlerhaftes Sequenzdiagramm: Login](sd_bilder/aufgabe_fehler.png)

Zusätzliche Informationen zum gewünschten Ablauf:
- Der Benutzer meldet sich mit Name und Passwort an.
- Das Formular lässt die Daten vom `AuthService` prüfen und **wartet** auf das Ergebnis.
- Erst **nach** erfolgreicher Prüfung wird eine neue `Session` **erzeugt** und die Willkommensseite angezeigt.
- Bei falschen Daten zeigt das Formular eine Fehlermeldung an.

1. Finde und beschreibe **alle Fehler** (Tabelle: Fehler → Warum falsch → Korrektur).
2. Zeichne das **korrigierte Diagramm**.

<details>
<summary><strong>Hinweis</strong> (erst aufklappen, wenn Du nicht weiterkommst)</summary>

Achte auf: Beschriftung der Nachrichten · Pfeilart der Antworten · zeitliche Reihenfolge · Guards · wie ein Objekt erzeugt wird · Sprache der Bezeichner.
</details>

---

## Aufgabe 4 – Vom Text zum Sequenzdiagramm: Buch ausleihen

Lies die Beschreibung und erstelle ein **Sequenzdiagramm**. Verwende **englische Bezeichner**.

> Ein **Mitglied** (Akteur) möchte in der Schulbibliothek ein Buch ausleihen. Es wendet sich an den Ausleihdienst (`service: LibraryService`) und übergibt sich selbst und das gewünschte Buch (`lend(member, book)`).
>
> Der Ausleihdienst fragt zuerst beim Mitglied-Objekt (`member: Member`) nach, ob es noch ausleihen darf (`canBorrow()`). Mitglieder dürfen höchstens 3 Bücher gleichzeitig haben.
>
> Darf das Mitglied ausleihen, fragt der Dienst beim Buch (`book: Book`) nach, ob es verfügbar ist (`isAvailable()`). Ist es verfügbar, **erzeugt** der Dienst eine neue Ausleihe (`loan: Loan`) mit einer Leihfrist von 28 Tagen, setzt das Buch auf „nicht verfügbar“ und trägt die Ausleihe beim Mitglied ein. Das Mitglied erhält das Rückgabedatum.
>
> Ist das Buch nicht verfügbar, erhält das Mitglied die Meldung „Book not available“. Darf das Mitglied nicht mehr ausleihen, erhält es „Limit reached“.

**Anforderungen:**
- Akteur und mindestens 4 Objekte
- Synchrone Nachrichten mit Antworten
- Eine **Objekterzeugung**
- Mindestens ein **`alt`**-Fragment mit Guards (verschachtelt erlaubt)

---

## Aufgabe 5 – Vom Diagramm zum Code

Setze Dein **korrigiertes Login-Diagramm** aus **Aufgabe 3** in **TypeScript** um.

- Klassen `LoginForm`, `AuthService` und `Session`
- Jede Nachricht im Diagramm wird ein **Methodenaufruf** im Code
- `alt` wird zu `if / else`
- Eine Datei `main.ts`, die einen erfolgreichen und einen fehlgeschlagenen Login durchspielt
- `npx tsc --noEmit` läuft ohne Fehler

---

## Aufgabe 6 – Vom Code zum Diagramm

Erstelle ein Sequenzdiagramm für den Aufruf `service.lend(member, book)` zu folgendem Code. Vergleiche es anschließend mit Deinem Diagramm aus Aufgabe 4.

```ts
class Book {
  private title: string;
  private available: boolean = true;

  constructor(title: string) {
    this.title = title;
  }

  public isAvailable(): boolean {
    return this.available;
  }

  public setAvailable(value: boolean): void {
    this.available = value;
  }

  public getTitle(): string {
    return this.title;
  }
}

class Loan {
  private book: Book;
  private dueDate: Date;

  constructor(book: Book, days: number) {
    this.book = book;
    this.dueDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  }

  public getDueDate(): Date {
    return this.dueDate;
  }

  public getBook(): Book {
    return this.book;
  }
}

class Member {
  private name: string;
  private loans: Loan[] = [];

  constructor(name: string) {
    this.name = name;
  }

  public canBorrow(): boolean {
    return this.loans.length < 3;
  }

  public addLoan(loan: Loan): void {
    this.loans.push(loan);
  }

  public getName(): string {
    return this.name;
  }
}

class LibraryService {
  public lend(member: Member, book: Book): string {
    if (!member.canBorrow()) {
      return 'Limit reached';
    }
    if (!book.isAvailable()) {
      return 'Book not available';
    }
    const loan: Loan = new Loan(book, 28);
    book.setAvailable(false);
    member.addLoan(loan);
    return `Due on ${loan.getDueDate().toLocaleDateString('de-AT')}`;
  }
}
```

**Fragen dazu:**
1. Welche Nachrichten sind **synchron**? Gibt es asynchrone?
2. An welcher Stelle wird ein Objekt **erzeugt**?
3. Welche Fragmente brauchst Du, um die beiden `if`-Abfragen darzustellen?
4. Welche Unterschiede gibt es zu Deinem Diagramm aus Aufgabe 4?

---

## Aufgabe 7 – Sequenzdiagramm zu Deiner React-App

Modelliere **zwei Abläufe aus Deiner eigenen React-App** aus den bisherigen Sprints. Vorschläge:

| Ablauf | Sprint |
|--------|--------|
| Daten laden mit `useEffect` und `fetch` (asynchron, Lade- und Fehlerzustand) | Sprint 1 |
| Navigation von der Liste zur Detailseite, die Detailseite lädt mit `useParams` | Sprint 2/3 |
| Element löschen über eine Callback-Prop (Kind → Eltern → State) | Sprint 3 |
| Suche mit Debounce (Timer, abgebrochene Anfragen) | Sprint 1 |

**Anforderungen:**
- Mindestens eine **asynchrone** Nachricht (z. B. `fetch`)
- Mindestens ein **`loop`** oder **`opt`**
- Die Diagramme passen zum **tatsächlichen Code**. Gib in der README an, zu welchen Dateien der Ablauf gehört.

---

## Mindestanforderungen (Abnahme)

- [ ] Theoriefragen aus **Aufgabe 1** beantwortet
- [ ] **Aufgabe 2:** Fragen zum Diagramm beantwortet
- [ ] **Aufgabe 3:** Fehlertabelle und korrigiertes Diagramm
- [ ] **Aufgabe 4:** Sequenzdiagramm „Buch ausleihen“
- [ ] **Aufgabe 5:** TypeScript-Code passend zum Diagramm, ohne Compilerfehler
- [ ] **Aufgabe 6:** Sequenzdiagramm zum Code und Antworten
- [ ] **Aufgabe 7:** zwei Sequenzdiagramme zur eigenen React-App
- [ ] In Deinen Diagrammen (Aufgaben 4, 6 und 7) kommen **alle** folgenden Elemente mindestens einmal vor:
  - [ ] Akteur und Objekt-Lebenslinien (`name: Class`)
  - [ ] Aktivierungsbalken
  - [ ] Synchrone Nachricht mit Antwort
  - [ ] Asynchrone Nachricht
  - [ ] Selbstaufruf
  - [ ] Objekterzeugung
  - [ ] `alt` mit Guards
  - [ ] `opt` mit Guard
  - [ ] `loop` mit Guard
- [ ] Alle Bezeichner auf **Englisch**
- [ ] Keine Fehler aus der Fehlertabelle der Lernunterlagen (Kap. 9)

---

## Bonus (für Schnelle)

- **Objektzerstörung** sinnvoll einsetzen, z. B. eine `Session`, die beim Logout beendet wird
- Zu Aufgabe 4 das passende **Klassendiagramm** zeichnen und prüfen, ob jede Nachricht eine Methode hat
- Ein Diagramm **in PlantUML und auf sequencediagram.org** erstellen und die Werkzeuge vergleichen
- **Peer-Review:** das Diagramm einer Mitschülerin oder eines Mitschülers aus Aufgabe 4 mit der Fehlertabelle prüfen

---

## Abgabe

1. Alle Diagramme als **PNG oder PDF** und als **Quelldatei** (`.puml`, `.drawio` oder Text von sequencediagram.org) im Git-Repository, Ordner `docs/uml/`
2. Der TypeScript-Code aus Aufgabe 5 im Ordner `src/login/`
3. `README.md` mit:
   - Antworten zu den Aufgaben 1, 2 und 6
   - Fehlertabelle zu Aufgabe 3
   - Jedes Diagramm eingebunden
   - Bei Aufgabe 7: zugehörige Dateien im Code
4. Kurze Präsentation (ca. 5 Min.): ein Diagramm aus Aufgabe 7 Schritt für Schritt erklären und die passende Stelle im Code zeigen

---

## Bewertung

| Kriterium | Gewichtung |
|-----------|-----------|
| Elemente **korrekt** verwendet (Pfeilarten, Antworten, Erzeugung, Aktivierung) | 25 % |
| Fragmente `alt`, `opt`, `loop` mit sinnvollen Guards | 15 % |
| Diagramme bilden den Ablauf **vollständig und in richtiger Reihenfolge** ab | 15 % |
| Code passt zum Diagramm (Aufgabe 5) und umgekehrt (Aufgabe 6) | 15 % |
| Diagramme zur eigenen App passen zum Code (Aufgabe 7) | 10 % |
| Theorie und Diagramm lesen (Aufgaben 1 und 2) | 10 % |
| Fehleranalyse (Aufgabe 3) | 5 % |
| Lesbarkeit und Präsentation | 5 % |
