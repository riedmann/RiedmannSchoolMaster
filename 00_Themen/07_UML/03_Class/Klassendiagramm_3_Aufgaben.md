# Sprint UML – Klassendiagramm: Aufgaben

> **Grundlage:** `Klassendiagramm_2_Lernunterlagen.md`
> **Kompetenzen:** siehe `Klassendiagramm_1_Themenuebersicht.md`
> **Bilder:** im Ordner `kd_bilder/` neben dieser Datei
> **Konvention:** Antworten auf Deutsch, alle **Bezeichner** (Klassen, Attribute, Methoden, Variablen) auf **Englisch**

**Alle Elemente (Klasse, abstrakte Klasse, Interface, public/private/protected) und alle Beziehungen (is a, realizes, has a mit Multiplizitäten) müssen in Deinen Diagrammen vorkommen.**

---

## Aufgabe 1 – Theorie

Beantworte die Fragen schriftlich in Deiner `README.md`.

1. Wofür verwendet man ein Klassendiagramm? Ist es ein Struktur- oder ein Verhaltensdiagramm?
2. Aus welchen **drei Abschnitten** besteht eine Klasse im Diagramm? Wie schreibt man ein Attribut und eine Methode?
3. Was bedeuten die Symbole `+`, `-` und `#`? Wer darf jeweils zugreifen?
4. Warum sollten Attribute meist **private** sein? Wie heißt dieses Prinzip?
5. Was ist der Unterschied zwischen einer **abstrakten Klasse** und einem **Interface**? Nenne je ein sinnvolles Beispiel.
6. Woran erkennst Du im Diagramm eine abstrakte Klasse, eine abstrakte Methode und ein Interface?
7. Erkläre den Unterschied zwischen **is a**, **realizes** und **has a**. Welches TypeScript-Schlüsselwort bzw. welches Code-Konstrukt gehört jeweils dazu?
8. Was bedeuten die Multiplizitäten `1`, `0..1`, `0..*` und `1..*`? Welcher TypeScript-Typ passt jeweils?
9. Auf welcher Seite der Linie steht die Multiplizität? Erkläre es am Beispiel `Customer 1 → 0..* Order`.

---

## Aufgabe 2 – Diagramm lesen

![Klassendiagramm MiniShop](kd_bilder/minishop.png)

Beantworte zum Diagramm:

1. Welche Klasse ist **abstrakt**? Woran erkennst Du das? Warum ist das hier sinnvoll?
2. Welche Attribute hat ein Objekt der Klasse `DigitalProduct`, inklusive der **geerbten**?
3. Darf die Klasse `PhysicalProduct` direkt auf `price` zugreifen? Darf die Klasse `Order` das? Begründe mit der Sichtbarkeit.
4. Lies **jede Assoziation** in beide Richtungen als ganzen Satz vor (z. B. „Ein Customer hat …“, „Eine Order gehört zu …“).
5. Kann es eine `Order` **ohne** `OrderItem` geben? Kann es ein `Product` geben, das in **keiner** Bestellung vorkommt? Woran erkennst Du das?
6. Warum ist `PaymentMethod` ein **Interface** und keine Oberklasse?
7. Warum hat die Assoziation `Order → PaymentMethod` die Multiplizität `0..1` und nicht `1`?
8. Der Shop soll künftig auch **Gutscheine** (`Voucher`) als Zahlungsart akzeptieren. Was musst Du im Diagramm ergänzen? Muss sich an `Order` etwas ändern?

---

## Aufgabe 3 – Fehler finden

Das folgende Klassendiagramm enthält **mindestens 7 Fehler**.

![Fehlerhaftes Klassendiagramm: Farm](kd_bilder/aufgabe_fehler.png)

Zusätzliche Informationen zum gewünschten Modell:
- `Animal` ist **abstrakt**. Es gibt nur konkrete Tierarten. Jede Tierart gibt ihren Laut selbst wieder.
- `Dog` und `Cat` **sind** Tiere.
- Katzen **können** gestreichelt werden.
- Ein Bauernhof hat **beliebig viele** Tiere. Jedes Tier lebt auf **genau einem** Bauernhof.
- Die Attribute von `Animal` sollen nur für Tierarten sichtbar sein.

1. Finde und beschreibe **alle Fehler** (Tabelle: Fehler → Warum falsch → Korrektur).
2. Zeichne das **korrigierte Diagramm**.

<details>
<summary><strong>Hinweis</strong> (erst aufklappen, wenn Du nicht weiterkommst)</summary>

Achte auf: Pfeilrichtungen · gestrichelte oder durchgezogene Linien · Kennzeichnung abstrakter Klassen und Methoden · Sichtbarkeitssymbole · Methodenschreibweise · **auf welcher Seite** die Multiplizitäten stehen.
</details>

---

## Aufgabe 4 – Vom Text zum Klassendiagramm: Schulbibliothek

Lies die Beschreibung und erstelle ein **Klassendiagramm** mit Attributen, Methoden, Datentypen, Sichtbarkeiten und Multiplizitäten. Verwende **englische Bezeichner** (z. B. `Media`, `Book`, `Loan`, `Shelf`).

> Die Schulbibliothek verwaltet **Medien**. Jedes Medium hat einen Titel, ein Erscheinungsjahr und eine Inventarnummer. Es gibt keine „Medien an sich“, sondern nur **Bücher** (mit ISBN und Seitenanzahl) und **DVDs** (mit Spieldauer in Minuten). Jedes Medium berechnet seine **Leihfrist** selbst: Bücher 28 Tage, DVDs 7 Tage.
>
> Die Medien stehen in **Regalen**. Ein Regal hat eine Bezeichnung (z. B. „A3“) und enthält beliebig viele Medien. Jedes Medium steht in genau einem Regal.
>
> **Schüler** und **Lehrer** können Medien ausleihen. Beide haben einen Namen und eine E-Mail-Adresse. Schüler haben zusätzlich eine Klasse, Lehrer ein Kürzel. Jeder Schüler kann **höchstens einen** Bibliotheksausweis haben, manche haben noch keinen.
>
> Eine **Ausleihe** speichert das Ausleihdatum und das Rückgabedatum. Sie verweist auf **genau ein** Medium und **genau eine** Person. Ein Medium kann im Laufe der Zeit **beliebig oft** ausgeliehen werden, eine Person kann **beliebig viele** Ausleihen haben.
>
> Sowohl Medien als auch Personen sollen **durchsuchbar** sein: Beide haben eine Methode `matches(searchTerm: string): boolean`.

**Anforderungen:**
- Mindestens **eine abstrakte Klasse** mit **abstrakter Methode**
- Mindestens **ein Interface**, das von mehreren Klassen realisiert wird
- **Vererbung**, **Realisierung** und mindestens **drei Assoziationen**
- Die Multiplizitäten `1`, `0..1` und `0..*` kommen jeweils mindestens einmal vor
- `public`, `private` und `protected` jeweils mindestens einmal **sinnvoll** eingesetzt

---

## Aufgabe 5 – Vom Diagramm zum Code

Setze Dein Klassendiagramm aus **Aufgabe 4** in **TypeScript** um.

- Jede Klasse und jedes Interface in einer eigenen Datei
- `abstract class`, `interface`, `extends`, `implements`, `public`/`private`/`protected` passend zum Diagramm
- Die Multiplizitäten müssen im Code **erkennbar** sein (`Typ`, `Typ | null`, `Typ[]`)
- Eine Datei `main.ts`, die einige Objekte erzeugt und die Methoden aufruft
- `npx tsc --noEmit` läuft ohne Fehler

---

## Aufgabe 6 – Vom Code zum Diagramm

Erstelle ein Klassendiagramm zu folgendem Code, **inklusive Multiplizitäten**:

```ts
interface Playable {
  play(): void;
  stop(): void;
}

abstract class Media {
  protected title: string;
  private durationSeconds: number;

  constructor(title: string, durationSeconds: number) {
    this.title = title;
    this.durationSeconds = durationSeconds;
  }

  public getDuration(): number {
    return this.durationSeconds;
  }

  public abstract getType(): string;
}

class Song extends Media implements Playable {
  private artist: string;

  constructor(title: string, duration: number, artist: string) {
    super(title, duration);
    this.artist = artist;
  }

  public getType(): string { return 'Song'; }
  public play(): void { console.log(`▶ ${this.title} – ${this.artist}`); }
  public stop(): void { console.log('■'); }
}

class Podcast extends Media implements Playable {
  private episode: number;

  constructor(title: string, duration: number, episode: number) {
    super(title, duration);
    this.episode = episode;
  }

  public getType(): string { return 'Podcast'; }
  public play(): void { console.log(`▶ ${this.title}, Folge ${this.episode}`); }
  public stop(): void { console.log('■'); }
}

class Playlist {
  private name: string;
  private entries: Media[] = [];

  constructor(name: string) {
    this.name = name;
  }

  public getName(): string {
    return this.name;
  }

  public add(m: Media): void {
    this.entries.push(m);
  }

  public getTotalDuration(): number {
    return this.entries.reduce((sum: number, m: Media): number => sum + m.getDuration(), 0);
  }
}

class User {
  private name: string;
  private playlists: Playlist[];
  private nowPlaying: Media | null = null;

  constructor(name: string) {
    this.name = name;
    this.playlists = [new Playlist('Favorites')];
  }

  public getName(): string {
    return this.name;
  }

  public createPlaylist(name: string): Playlist {
    const p: Playlist = new Playlist(name);
    this.playlists.push(p);
    return p;
  }

  public setNowPlaying(m: Media): void {
    this.nowPlaying = m;
  }

  public getNowPlaying(): Media | null {
    return this.nowPlaying;
  }
}
```

**Fragen dazu:**
1. Welche Multiplizität hat die Assoziation `Playlist → Media`? Woran erkennst Du das im Code?
2. Welche Multiplizität hat `User → Playlist`? Warum nicht `0..*`?
3. Welche Multiplizität hat `User → Media` (über `nowPlaying`)?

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
  - [ ] Assoziation (has a) mit Multiplizitäten an **beiden** Enden
  - [ ] Multiplizitäten `1`, `0..1` und `0..*` (bzw. `*`)
- [ ] Alle Bezeichner auf **Englisch**
- [ ] Keine Fehler aus der Fehlertabelle der Lernunterlagen (Kap. 8)

---

## Bonus (für Schnelle)

- Weitere Multiplizitäten einsetzen, z. B. `1..*` oder einen festen Bereich wie `2..5`, und im Code durchsetzen (Konstruktor, Prüfung in `add()`)
- Ein **Klassendiagramm zu Deiner React-App** aus den vorherigen Sprints: Welche Typen und Interfaces (`Product`, `CartItem`, Store-Interface) gibt es, wie hängen sie zusammen, mit welchen Multiplizitäten?
- Ein Diagramm **in draw.io und in PlantUML** erstellen und die Werkzeuge in 3–4 Sätzen vergleichen
- **Peer-Review:** das Diagramm einer Mitschülerin oder eines Mitschülers aus Aufgabe 4 mit der Fehlertabelle prüfen

---

## Abgabe

1. Alle Diagramme als **PNG oder PDF** und als **Quelldatei** (`.drawio` oder `.puml`) im Git-Repository, Ordner `docs/uml/`
2. Der TypeScript-Code aus Aufgabe 5 im Ordner `src/library/`
3. `README.md` mit:
   - Antworten zu den Aufgaben 1, 2 und 6
   - Fehlertabelle zu Aufgabe 3
   - Jedes Diagramm eingebunden
4. Kurze Präsentation (ca. 5 Min.): Dein Diagramm aus Aufgabe 4 erklären, alle Multiplizitäten vorlesen und an einer Stelle zeigen, wie sie im Code umgesetzt sind

---

## Bewertung

| Kriterium | Gewichtung |
|-----------|-----------|
| Elemente und Beziehungen **korrekt** verwendet (Symbole, Pfeilrichtungen, Kennzeichnung) | 25 % |
| Multiplizitäten vollständig, auf der richtigen Seite und fachlich passend | 15 % |
| Modell aus Aufgabe 4 fachlich sinnvoll (richtige Wahl von is a / realizes / has a) | 15 % |
| Code passt zum Diagramm (Aufgabe 5) und umgekehrt (Aufgabe 6) | 20 % |
| Theorie und Diagramm lesen (Aufgaben 1 und 2) | 10 % |
| Fehleranalyse (Aufgabe 3) | 5 % |
| Lesbarkeit und Präsentation | 10 % |
