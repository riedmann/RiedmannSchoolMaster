# Sprint – React Komponenten mit Props – Aufgaben

> **Siehe auch:** `Props_1_Themenuebersicht.md` (Kompetenzen) · `Props_2_Lernunterlagen.md` (Theorie)
> **Konvention:** Antworten auf Deutsch, alle **Bezeichner** (Komponenten, Props, Interfaces) auf **Englisch**
> **TypeScript:** Jede Komponente hat ein `interface …Props` und den Rückgabetyp `JSX.Element`. Kein `any`.
> **Nicht Teil dieses Sprints:** Array-Funktionen (`map()`, `filter()` …). Komponenten werden einzeln aufgerufen.

---

## Übersicht

| Nr. | Aufgabe | Art | Punkte |
|-----|---------|-----|--------|
| 1 | Theoriefragen | schriftlich | 10 |
| 2 | Code lesen: Was wird angezeigt? | schriftlich | 12 |
| 3 | Fehler finden | schriftlich + Code | 14 |
| 4 | Komponenten bauen: Profilseite | Code | 22 |
| 5 | Callback-Props: Lautstärkeregler | Code | 14 |
| 6 | Eigene Komponentenbibliothek | Code + Präsentation | 28 |
| **Summe** | | | **100** |
| Bonus | Komponente mit `useState` **und** Props | Code | +8 |

---

## Aufgabe 1 – Theoriefragen (10 Punkte)

Beantworte die Fragen in eigenen Worten (jeweils 1–3 Sätze).

1. Was ist eine Komponente, und warum muss ihr Name mit einem **Großbuchstaben** beginnen? *(1 P)*
2. Was sind Props? Vergleiche sie mit den Parametern einer normalen Funktion. *(1 P)*
3. Wie kennzeichnet man im Interface ein **optionales** Prop? Welchen Wert hat es, wenn es nicht übergeben wird? *(2 P)*
4. Wo und wie gibt man einen **Standardwert** für ein Prop an? *(1 P)*
5. Was ist der Unterschied zwischen `size="10"` und `size={10}`? *(1 P)*
6. Was bedeutet beim Aufruf `<Button label="OK" disabled />` das alleinstehende `disabled`? *(1 P)*
7. Was ist `children`, und welchen Typ verwendet man dafür? *(1 P)*
8. Warum darf eine Komponente ihre Props nicht ändern? Wie kann ein Kind trotzdem erreichen, dass sich ein Wert bei den Eltern ändert? *(2 P)*

---

## Aufgabe 2 – Code lesen: Was wird angezeigt? (12 Punkte)

```tsx
type AlertType = 'info' | 'warning' | 'error';

interface AlertProps {
  message: string;
  type?: AlertType;
  title?: string;
  isClosable?: boolean;
}

export function Alert({ message, type = 'info', title, isClosable = false }: AlertProps): JSX.Element {
  const icon: string = type === 'error' ? '⛔' : type === 'warning' ? '⚠️' : 'ℹ️';
  return (
    <div className={`alert alert-${type}`}>
      {icon} {title !== undefined && <strong>{title}: </strong>}
      {message}
      {isClosable && <button>✕</button>}
    </div>
  );
}
```

**2.1** *(8 P)* Gib für jeden Aufruf an: CSS-Klasse, Icon, ob ein Titel angezeigt wird, ob ein ✕-Button erscheint.

```tsx
<Alert message="Gespeichert" />                                          {/* a */}
<Alert message="Akku fast leer" type="warning" isClosable />             {/* b */}
<Alert message="Server nicht erreichbar" type="error" title="Fehler" />  {/* c */}
<Alert message="Neue Version" title="" isClosable={false} />             {/* d */}
```

*(Tipp: Schau Dir Aufruf d genau an.)*

**2.2** *(2 P)* Welche der Props sind Pflichtfelder, welche optional mit Standardwert, welche optional ohne Standardwert?

**2.3** *(2 P)* Welche **zwei** der folgenden Aufrufe liefern einen TypeScript-Fehler? Begründe.

```tsx
<Alert type="error" />
<Alert message="Hallo" type="success" />
<Alert message="Hallo" isClosable={true} />
<Alert message={'Hallo ' + 'Welt'} />
```

---

## Aufgabe 3 – Fehler finden (14 Punkte)

Jedes Code-Stück enthält **mindestens einen** Fehler. Beschreibe den Fehler und schreibe den **korrigierten** Code. *(je 2 P)*

### 3.1

```tsx
export function priceTag({ price }: PriceTagProps): JSX.Element {
  return <span>{price.toFixed(2)} €</span>;
}

// Aufruf
<priceTag price={9.9} />
```

### 3.2

```tsx
export function Avatar({ url, size }): JSX.Element {
  return <img src={url} width={size} />;
}
```

### 3.3

```tsx
interface RatingProps {
  stars: number;
}

// Aufruf
<Rating stars="4" />
```

### 3.4

```tsx
interface ChipProps {
  label: string;
  color: 'blue';   // Standardwert blau
}

export function Chip({ label, color }: ChipProps): JSX.Element {
  return <span className={`chip chip-${color}`}>{label}</span>;
}
```

*(Gewünscht: `color` ist optional, erlaubt `'blue' | 'green' | 'red'`, Standard `'blue'`.)*

### 3.5

```tsx
interface ProfileProps {
  name: string;
  nickname?: string;
}

export function Profile({ name, nickname }: ProfileProps): JSX.Element {
  const display: string = name + ' (' + nickname.toUpperCase() + ')';
  return <p>{display}</p>;
}
```

### 3.6

```tsx
interface PanelProps {
  heading: string;
}

export function Panel({ heading, children }: PanelProps): JSX.Element {
  return <div><h2>{heading}</h2>{children}</div>;
}
```

### 3.7

```tsx
interface LikeButtonProps {
  likes: number;
}

export function LikeButton({ likes }: LikeButtonProps): JSX.Element {
  function handleClick(): void {
    likes = likes + 1;
  }
  return <button onClick={handleClick}>👍 {likes}</button>;
}
```

*(Hinweis: TypeScript meldet hier keinen Fehler. Warum funktioniert es trotzdem nicht? Löse es mit einer Callback-Prop `onLike`.)*

---

## Aufgabe 4 – Komponenten bauen: Profilseite (22 Punkte)

Erstelle die folgenden Komponenten, jede in einer eigenen Datei unter `src/components/`, und rufe sie in `App.tsx` auf.

### 4.1 `Avatar` *(4 P)*

| Prop | Typ | Pflicht? | Standard |
|------|-----|----------|----------|
| `imageUrl` | `string` | ja | – |
| `altText` | `string` | ja | – |
| `size` | `'small' \| 'medium' \| 'large'` | nein | `'medium'` |
| `isRound` | `boolean` | nein | `true` |

Größen: small = 32 px, medium = 64 px, large = 128 px (abgeleiteter Wert).

### 4.2 `StatBox` *(4 P)*

| Prop | Typ | Pflicht? | Standard |
|------|-----|----------|----------|
| `label` | `string` | ja | – |
| `value` | `number` | ja | – |
| `unit` | `string` | nein | – (ohne Standard: nur anzeigen, wenn vorhanden) |

Beispiel: `<StatBox label="Follower" value={1250} />`, `<StatBox label="Laufstrecke" value={42.2} unit="km" />`

### 4.3 `Tag` *(4 P)*

| Prop | Typ | Pflicht? | Standard |
|------|-----|----------|----------|
| `text` | `string` | ja | – |
| `color` | `'gray' \| 'blue' \| 'green' \| 'red'` | nein | `'gray'` |

### 4.4 `ProfileCard` mit `children` *(6 P)*

| Prop | Typ | Pflicht? | Standard |
|------|-----|----------|----------|
| `name` | `string` | ja | – |
| `role` | `string` | nein | `'Schüler:in'` |
| `bio` | `string` | nein | – |
| `children` | `ReactNode` | ja | – |

`ProfileCard` verwendet **intern** `Avatar`. Zwischen den Tags werden `StatBox`- und `Tag`-Komponenten übergeben.

### 4.5 Aufruf in `App.tsx` *(4 P)*

- [ ] Zwei verschiedene Profilkarten.
- [ ] Jede Komponente wird mindestens einmal **nur mit Pflichtfeldern** und einmal **mit allen Props** aufgerufen.
- [ ] Mindestens eine Boolean-Kurzform (`isRound`) und ein Ausdruck in `{ }` (z. B. `value={2026 - 2009}`).

---

## Aufgabe 5 – Callback-Props: Lautstärkeregler (14 Punkte)

### 5.1 `VolumeButton` *(4 P)*

| Prop | Typ | Pflicht? | Standard |
|------|-----|----------|----------|
| `label` | `string` | ja | – |
| `change` | `number` | ja | – |
| `disabled` | `boolean` | nein | `false` |
| `onChange` | `(change: number) => void` | ja | – |

Beim Klick ruft der Button `onChange(change)` auf.

### 5.2 `VolumeDisplay` *(4 P)*

| Prop | Typ | Pflicht? | Standard |
|------|-----|----------|----------|
| `volume` | `number` | ja | – |
| `max` | `number` | nein | `100` |

Zeigt z. B. `🔊 60 / 100`. Bei 0 erscheint `🔇`, bei über 80 % des Maximums zusätzlich `⚠ laut`.

### 5.3 `VolumeControl` (Elternkomponente) *(6 P)*

- [ ] Hält den State `volume` (Start 50, Grenzen 0 bis 100). *(2 P)*
- [ ] Ruft vier `VolumeButton` auf: **−10**, **−1**, **+1**, **+10**, alle mit derselben Funktion `handleChange`. *(2 P)*
- [ ] Buttons werden an der Grenze deaktiviert (`disabled={volume === 0}` …), `handleChange` hält den Wert mit `Math.min`/`Math.max` in den Grenzen. *(2 P)*

---

## Aufgabe 6 – Eigene Komponentenbibliothek (28 Punkte)

Erstelle zu einem **eigenen Thema** (z. B. Sportverein, Wetter-App, Speisekarte, Spieleshop) mindestens **vier** eigene, wiederverwendbare Komponenten und eine Seite, die sie verwendet.

**Pflicht-Konstrukte** (alle müssen vorkommen):

| Konstrukt | Punkte |
|-----------|--------|
| Mindestens 4 Komponenten, je eigene Datei, PascalCase, `interface …Props` | 4 |
| Pflichtfelder vom Typ `string`, `number` **und** `boolean` | 3 |
| Mindestens 3 optionale Props **mit** Standardwert | 3 |
| Mindestens 1 optionales Prop **ohne** Standardwert, korrekt mit `!== undefined` geprüft | 2 |
| Mindestens 1 Union-Typ (erlaubte Werte) | 2 |
| Mindestens 1 Komponente mit `children` | 3 |
| Mindestens 1 Callback-Prop (`on…`), State liegt bei den Eltern | 4 |
| Eine Komponente verwendet eine andere Komponente intern | 2 |
| Jede Komponente mehrmals mit **unterschiedlichen** Props aufgerufen | 2 |
| Präsentation (3 Minuten): Interfaces zeigen, Pflicht/optional/Standard begründen | 3 |

---

## Bonus – Komponente mit `useState` und Props (+8 Punkte)

Erstelle eine Komponente `Accordion`:

| Prop | Typ | Pflicht? | Standard |
|------|-----|----------|----------|
| `title` | `string` | ja | – |
| `children` | `ReactNode` | ja | – |
| `isInitiallyOpen` | `boolean` | nein | `false` |
| `onToggle` | `(isOpen: boolean) => void` | nein | – |

- [ ] Ob das Accordion offen ist, speichert es in **eigenem State**, Startwert aus `isInitiallyOpen`. *(3 P)*
- [ ] Klick auf den Titel klappt auf/zu und ruft `onToggle` auf, **falls** es übergeben wurde. *(3 P)*
- [ ] Drei Accordions in `App.tsx` (FAQ), eines davon anfangs offen. *(2 P)*

---

## Abnahme (Checkliste vor der Abgabe)

- [ ] `npm run build` läuft ohne Fehler.
- [ ] Jede Komponente: eigene Datei, PascalCase, `interface …Props`, Rückgabetyp `JSX.Element`.
- [ ] Kein `any`, keine Props ohne Typ.
- [ ] Standardwerte stehen beim **Destructuring**, nicht im Interface.
- [ ] Optionale Props ohne Standardwert werden vor der Verwendung geprüft.
- [ ] Keine Komponente verändert ihre Props.
- [ ] Bezeichner sind auf Englisch, Kommentare und Antworten auf Deutsch.

---

## Abgabe

- Aufgaben 1–3: als Markdown-Datei `antworten.md` im Projekt-Repository
- Aufgaben 4–6: Vite-Projekt im Repository, eine Komponente pro Datei unter `src/components/`
- Link zum Repository im Kursportal abgeben

---

## Bewertung

| Punkte | Note |
|--------|------|
| 89–100 | Sehr gut (1) |
| 76–88 | Gut (2) |
| 63–75 | Befriedigend (3) |
| 50–62 | Genügend (4) |
| < 50 | Nicht genügend (5) |

**Viel Erfolg! 🎓**
