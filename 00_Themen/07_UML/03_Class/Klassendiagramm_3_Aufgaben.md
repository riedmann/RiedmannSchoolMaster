# Sprint UML – Klassendiagramm: Aufgaben

> **Grundlage:** `Klassendiagramm_2_Lernunterlagen.md`
> **Kompetenzen:** siehe `Klassendiagramm_1_Themenuebersicht.md`
> **Bilder:** im Ordner `kd_bilder/` neben dieser Datei

**Alle Elemente (Klasse, abstrakte Klasse, Interface, public/private/protected) und alle Beziehungen (is a, realizes, has a, Aggregation, Komposition) müssen in Deinen Diagrammen vorkommen.**

---

## Aufgabe 1 – Theorie

Beantworte die Fragen schriftlich in Deiner `README.md`.

1. Wofür verwendet man ein Klassendiagramm? Ist es ein Struktur- oder ein Verhaltensdiagramm?
2. Aus welchen **drei Abschnitten** besteht eine Klasse im Diagramm? Wie schreibt man ein Attribut und eine Methode?
3. Was bedeuten die Symbole `+`, `-` und `#`? Wer darf jeweils zugreifen?
4. Warum sollten Attribute meist **private** sein? Wie heißt dieses Prinzip?
5. Was ist der Unterschied zwischen einer **abstrakten Klasse** und einem **Interface**? Nenne je ein sinnvolles Beispiel.
6. Woran erkennst Du im Diagramm eine abstrakte Klasse, eine abstrakte Methode und ein Interface?
7. Erkläre den Unterschied zwischen **is a**, **realizes** und **has a**. Welches TypeScript-Schlüsselwort gehört jeweils dazu?
8. Was ist der Unterschied zwischen **Aggregation** und **Komposition**? Auf welcher Seite sitzt die Raute?

---

## Aufgabe 2 – Diagramm lesen

![Klassendiagramm MiniShop](kd_bilder/minishop.png)

Beantworte zum Diagramm:

1. Welche Klasse ist **abstrakt**? Woran erkennst Du das? Warum ist das hier sinnvoll?
2. Welche Attribute hat ein Objekt der Klasse `DigitalesProdukt`, inklusive der **geerbten**?
3. Darf die Klasse `PhysischesProdukt` direkt auf `preis` zugreifen? Darf die Klasse `Bestellung` das? Begründe mit der Sichtbarkeit.
4. Was passiert mit den `Bestellposition`-Objekten, wenn eine `Bestellung` gelöscht wird? Was passiert mit den `Produkt`-Objekten, wenn eine `Kategorie` gelöscht wird?
5. Warum ist `Zahlungsart` ein **Interface** und keine Oberklasse?
6. Der Shop soll künftig auch **Gutscheine** als Zahlungsart akzeptieren. Was musst Du im Diagramm ergänzen? Was muss sich an `Bestellung` ändern?

---

## Aufgabe 3 – Fehler finden

Das folgende Klassendiagramm enthält **mindestens 7 Fehler**.

![Fehlerhaftes Klassendiagramm: Bauernhof](kd_bilder/aufgabe_fehler.png)

Zusätzliche Informationen zum gewünschten Modell:
- `Tier` ist **abstrakt**. Es gibt nur konkrete Tierarten. Jede Tierart gibt ihren Laut selbst wieder.
- Hund und Katze **sind** Tiere.
- Katzen **können** gestreichelt werden.
- Tiere können von einem Bauernhof zu einem anderen **verkauft** werden.
- Die Attribute von `Tier` sollen nur für Tierarten sichtbar sein.

1. Finde und beschreibe **alle Fehler** (Tabelle: Fehler → Warum falsch → Korrektur).
2. Zeichne das **korrigierte Diagramm**.

<details>
<summary><strong>Hinweis</strong> (erst aufklappen, wenn Du nicht weiterkommst)</summary>

Achte auf: Pfeilrichtungen · gestrichelte oder durchgezogene Linien · Kennzeichnung abstrakter Klassen und Methoden · Sichtbarkeitssymbole · Methodenschreibweise · Lage und Art der Raute (Löschtest!).
</details>

---

## Aufgabe 4 – Vom Text zum Klassendiagramm: Schulbibliothek

Lies die Beschreibung und erstelle ein **Klassendiagramm** mit Attributen, Methoden, Datentypen und Sichtbarkeiten.

> Die Schulbibliothek verwaltet **Medien**. Jedes Medium hat einen Titel, ein Erscheinungsjahr und eine Inventarnummer. Es gibt keine „Medien an sich“, sondern nur **Bücher** (mit ISBN und Seitenanzahl) und **DVDs** (mit Spieldauer in Minuten). Jedes Medium berechnet seine **Leihfrist** selbst: Bücher 28 Tage, DVDs 7 Tage.
>
> Die Bibliothek besteht aus mehreren **Regalen**. Wird die Bibliothek aufgelöst, gibt es auch die Regale nicht mehr. Ein Regal enthält Medien; Medien können aber von einem Regal in ein anderes umgestellt werden.
>
> **Schüler** und **Lehrer** können Medien ausleihen. Beide haben einen Namen und eine E-Mail-Adresse. Eine **Ausleihe** speichert das Ausleihdatum und das Rückgabedatum und verweist auf genau ein Medium und eine Person.
>
> Sowohl Medien als auch Personen sollen **durchsuchbar** sein: Beide haben eine Methode `passtZu(suchbegriff: string): boolean`.

**Anforderungen:**
- Mindestens **eine abstrakte Klasse** mit **abstrakter Methode**
- Mindestens **ein Interface**, das von mehreren Klassen realisiert wird
- **Vererbung**, **Realisierung**, **Assoziation**, **Aggregation** und **Komposition**
- `public`, `private` und `protected` jeweils mindestens einmal **sinnvoll** eingesetzt

---

## Aufgabe 5 – Vom Diagramm zum Code

Setze Dein Klassendiagramm aus **Aufgabe 4** in **TypeScript** um.

- Jede Klasse und jedes Interface in einer eigenen Datei
- `abstract class`, `interface`, `extends`, `implements`, `public`/`private`/`protected` passend zum Diagramm
- Aggregation und Komposition müssen im Code **erkennbar** sein (Teile übergeben bzw. im Ganzen erzeugen)
- Eine Datei `main.ts`, die einige Objekte erzeugt und die Methoden aufruft
- `npx tsc --noEmit` läuft ohne Fehler

---

## Aufgabe 6 – Vom Code zum Diagramm

Erstelle ein Klassendiagramm zu folgendem Code:

```ts
interface Abspielbar {
  abspielen(): void;
  stoppen(): void;
}

abstract class Medium {
  protected titel: string;
  private dauerSekunden: number;

  constructor(titel: string, dauerSekunden: number) {
    this.titel = titel;
    this.dauerSekunden = dauerSekunden;
  }

  public getDauer(): number {
    return this.dauerSekunden;
  }

  public abstract getTyp(): string;
}

class Song extends Medium implements Abspielbar {
  private interpret: string;

  constructor(titel: string, dauer: number, interpret: string) {
    super(titel, dauer);
    this.interpret = interpret;
  }

  public getTyp(): string { return 'Song'; }
  public abspielen(): void { console.log(`▶ ${this.titel} – ${this.interpret}`); }
  public stoppen(): void { console.log('■'); }
}

class Podcast extends Medium implements Abspielbar {
  private folge: number;

  constructor(titel: string, dauer: number, folge: number) {
    super(titel, dauer);
    this.folge = folge;
  }

  public getTyp(): string { return 'Podcast'; }
  public abspielen(): void { console.log(`▶ ${this.titel}, Folge ${this.folge}`); }
  public stoppen(): void { console.log('■'); }
}

class Playlist {
  private name: string;
  private eintraege: Medium[] = [];

  constructor(name: string) {
    this.name = name;
  }

  public getName(): string {
    return this.name;
  }

  public hinzufuegen(m: Medium): void {
    this.eintraege.push(m);
  }

  public getGesamtdauer(): number {
    return this.eintraege.reduce((s: number, m: Medium): number => s + m.getDauer(), 0);
  }
}

class Benutzer {
  private name: string;
  private playlists: Playlist[];

  constructor(name: string) {
    this.name = name;
    this.playlists = [new Playlist('Favoriten')];
  }

  public getName(): string {
    return this.name;
  }

  public neuePlaylist(name: string): Playlist {
    const p: Playlist = new Playlist(name);
    this.playlists.push(p);
    return p;
  }
}
```

**Fragen dazu:**
1. Ist die Beziehung **Playlist – Medium** eine Aggregation oder eine Komposition? Begründe am Code.
2. Ist die Beziehung **Benutzer – Playlist** eine Aggregation oder eine Komposition? Begründe am Code.

---

## Mindestanforderungen (Abnahme)

- [ ] Theoriefragen aus **Aufgabe 1** beantwortet
- [ ] **Aufgabe 2:** Fragen zum Diagramm beantwortet
- [ ] **Aufgabe 3:** Fehlertabelle und korrigiertes Diagramm
- [ ] **Aufgabe 4:** Klassendiagramm Schulbibliothek
- [ ] **Aufgabe 5:** TypeScript-Code passend zum Diagramm, ohne Compilerfehler
- [ ] **Aufgabe 6:** Klassendiagramm zum Code und Antworten
- [ ] In Deinen Diagrammen (Aufgaben 4 und 6) kommen **alle** folgenden Elemente mindestens einmal vor:
  - [ ] Klasse mit Attributen (mit Typ) und Methoden (mit Parametern und Rückgabetyp)
  - [ ] Abstrakte Klasse mit abstrakter Methode, korrekt gekennzeichnet
  - [ ] Interface mit `«interface»`
  - [ ] Sichtbarkeiten `+`, `-` und `#`
  - [ ] Vererbung (is a)
  - [ ] Realisierung (realizes)
  - [ ] Assoziation (has a)
  - [ ] Aggregation
  - [ ] Komposition
- [ ] Keine Fehler aus der Fehlertabelle der Lernunterlagen (Kap. 7)

---

## Bonus (für Schnelle)

- **Multiplizitäten** ergänzen (z. B. eine Bestellung hat `1..*` Positionen, ein Regal enthält `0..*` Medien) (die Schreibweise ist nicht Teil der Lernunterlagen, recherchiere sie selbst)
- Ein **Klassendiagramm zu Deiner React-App** aus den vorherigen Sprints: Welche Typen/Interfaces (`Product`, `CartItem`, Store-Interface) gibt es, wie hängen sie zusammen?
- Ein Diagramm **in draw.io und in PlantUML** erstellen und die Werkzeuge in 3–4 Sätzen vergleichen
- **Peer-Review:** das Diagramm einer Mitschülerin oder eines Mitschülers aus Aufgabe 4 mit der Fehlertabelle prüfen

---

## Abgabe

1. Alle Diagramme als **PNG oder PDF** und als **Quelldatei** (`.drawio` oder `.puml`) im Git-Repository, Ordner `docs/uml/`
2. Der TypeScript-Code aus Aufgabe 5 im Ordner `src/bibliothek/`
3. `README.md` mit:
   - Antworten zu den Aufgaben 1, 2 und 6
   - Fehlertabelle zu Aufgabe 3
   - Jedes Diagramm eingebunden
4. Kurze Präsentation (ca. 5 Min.): Dein Diagramm aus Aufgabe 4 erklären und an einer Stelle zeigen, wie es im Code umgesetzt ist

---

## Bewertung

| Kriterium | Gewichtung |
|-----------|-----------|
| Elemente und Beziehungen **korrekt** verwendet (Symbole, Pfeilrichtungen, Kennzeichnung) | 30 % |
| Modell aus Aufgabe 4 fachlich sinnvoll (richtige Wahl von is a / realizes / has a, Aggregation vs. Komposition) | 20 % |
| Code passt zum Diagramm (Aufgabe 5) und umgekehrt (Aufgabe 6) | 20 % |
| Theorie und Diagramm lesen (Aufgaben 1 und 2) | 10 % |
| Fehleranalyse (Aufgabe 3) | 10 % |
| Lesbarkeit und Präsentation | 10 % |
