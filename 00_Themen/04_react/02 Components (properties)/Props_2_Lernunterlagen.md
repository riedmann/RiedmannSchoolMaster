# Sprint – React Komponenten mit Props – Lernunterlagen

> **Inhalt:** Komponenten schreiben, Props mit TypeScript typisieren, Pflichtfelder, optionale Felder, Standardwerte, Aufruf
> **Siehe auch:** `Props_1_Themenuebersicht.md` (Kompetenzen) · `Props_3_Aufgaben.md` (Aufgaben)
> **Bilder:** im Ordner `props_bilder/` neben dieser Datei
> **Nicht Teil dieses Sprints:** Array-Funktionen (`map()`, `filter()` …) und Listen von Komponenten
> **Version:** React 19, TypeScript
> **Konvention:** Erklärungen auf Deutsch, alle **Bezeichner** auf **Englisch**, Code **explizit typisiert**

---

## Inhaltsverzeichnis

1. [Komponenten](#1-komponenten)
2. [Props mit TypeScript](#2-props-mit-typescript)
3. [Komponenten aufrufen](#3-komponenten-aufrufen)
4. [children](#4-children)
5. [Funktionen als Props (Callbacks)](#5-funktionen-als-props-callbacks)
6. [Häufige Fehler](#6-häufige-fehler)
7. [Spickzettel](#7-spickzettel)

---

## 1. Komponenten

### 1.1 Was ist eine Komponente?

Eine **Komponente** ist ein wiederverwendbarer Baustein der Oberfläche, zum Beispiel ein Button, eine Karte oder eine Navigationsleiste. In React ist eine Komponente eine **Funktion, die JSX zurückgibt**.

```tsx
import type { JSX } from 'react';

export function Logo(): JSX.Element {
  return <h1>🚀 MyApp</h1>;
}
```

| Regel | Beispiel |
|-------|----------|
| Name in **PascalCase** (erster Buchstabe groß) | `UserCard`, nicht `userCard` |
| Rückgabetyp `JSX.Element` | `function Logo(): JSX.Element` |
| Genau **ein** Wurzelelement (oder Fragment `<>…</>`) | `return <><h1/><p/></>;` |
| Eine Komponente pro Datei, Dateiname = Komponentenname | `src/components/UserCard.tsx` |

> Warum PascalCase? React unterscheidet daran **eigene Komponenten** (`<Logo />`) von **HTML-Elementen** (`<div>`).

### 1.2 Exportieren und importieren

```tsx
// src/components/Logo.tsx
export function Logo(): JSX.Element { … }
```

```tsx
// src/App.tsx
import { Logo } from './components/Logo';

export function App(): JSX.Element {
  return (
    <header>
      <Logo />
    </header>
  );
}
```

Die Komponente wird wie ein **HTML-Tag** aufgerufen. Hat sie keinen Inhalt, schreibt man sie **selbstschließend**: `<Logo />`.

Die Komponente `Logo` zeigt immer dasselbe an. Damit sie flexibel wird, braucht sie **Props**.

---

## 2. Props mit TypeScript

### 2.1 Was sind Props?

**Props** (*properties*) sind die **Parameter** einer Komponente. Die Elternkomponente übergibt sie beim Aufruf, die Kindkomponente liest sie.

| Funktion in TypeScript | Komponente in React |
|------------------------|---------------------|
| `function greet(name: string): string` | `function Greeting({ name }: GreetingProps): JSX.Element` |
| Aufruf: `greet('Anna')` | Aufruf: `<Greeting name="Anna" />` |

![Props fließen von oben nach unten](props_bilder/props_fluss.png)

> **Merke:** Props fließen **von oben nach unten** (Eltern → Kind). Will das Kind etwas nach oben melden, ruft es eine **Funktion** auf, die es als Prop bekommen hat (Kapitel 5).

### 2.2 Props typisieren: das Props-Interface

Für jede Komponente beschreibt man die Props mit einem **Interface**. Konvention: `<Komponentenname>Props`.

```tsx
// src/components/Greeting.tsx
import type { JSX } from 'react';

interface GreetingProps {
  name: string;   // Pflichtfeld
}

export function Greeting({ name }: GreetingProps): JSX.Element {
  return <h2>Hallo {name}!</h2>;
}
```

**Aufbau der Signatur:**

```tsx
export function Greeting({ name }: GreetingProps): JSX.Element
//                        ▲         ▲               ▲
//                        │         │               └─ Rückgabetyp
//                        │         └───────────────── Typ des Props-Objekts
//                        └─────────────────────────── Destructuring: holt name aus dem Props-Objekt
```

React übergibt **alle** Props in **einem Objekt**. Mit Destructuring `{ name }` holt man die einzelnen Werte heraus. Ohne Destructuring sähe es so aus:

```tsx
export function Greeting(props: GreetingProps): JSX.Element {
  return <h2>Hallo {props.name}!</h2>;
}
```

Beide Varianten sind gleichwertig. In diesen Unterlagen wird **Destructuring** verwendet, weil Standardwerte damit einfacher sind (Kapitel 2.5).

> `interface` oder `type`? Beides funktioniert: `type GreetingProps = { name: string };`. Im Unterricht verwenden wir für Props `interface`.

### 2.3 Pflichtfelder

Jedes Feld im Interface **ohne** Fragezeichen ist ein **Pflichtfeld**. Fehlt es beim Aufruf, meldet TypeScript einen Fehler, und zwar **schon im Editor**, nicht erst im Browser.

```tsx
<Greeting name="Anna" />   // ✅
<Greeting />               // ❌ Fehler
```

```
error TS2741: Property 'name' is missing in type '{}' but required in type 'GreetingProps'.
```

### 2.4 Optionale Felder: `?`

Ein Fragezeichen hinter dem Namen macht ein Prop **optional**. Wird es nicht übergeben, ist sein Wert **`undefined`**.

```tsx
interface UserCardProps {
  name: string;       // Pflicht
  age?: number;       // optional → Typ ist eigentlich number | undefined
}
```

Weil der Wert `undefined` sein kann, muss man das beim Verwenden **prüfen**. TypeScript erzwingt das:

```tsx
const years: number = age;          // ❌ Type 'number | undefined' is not assignable to type 'number'.

{age !== undefined && <p>{age} Jahre</p>}   // ✅ nur anzeigen, wenn vorhanden
```

### 2.5 Standardwerte (Default-Werte)

Hat ein optionales Prop einen sinnvollen Standardwert, gibt man ihn **beim Destructuring** mit `=` an. Dann ist der Wert **nie** `undefined`.

```tsx
// src/components/Button.tsx
import type { JSX } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ButtonProps {
  label: string;              // Pflichtfeld
  variant?: ButtonVariant;    // optional, Standard: 'primary'
  disabled?: boolean;         // optional, Standard: false
}

export function Button({ label, variant = 'primary', disabled = false }: ButtonProps): JSX.Element {
  return (
    <button className={`btn btn-${variant}`} disabled={disabled}>
      {label}
    </button>
  );
}
```

| Aufruf | `variant` | `disabled` |
|--------|-----------|------------|
| `<Button label="Speichern" />` | `'primary'` (Standard) | `false` (Standard) |
| `<Button label="Abbrechen" variant="secondary" />` | `'secondary'` | `false` (Standard) |
| `<Button label="Löschen" variant="danger" disabled />` | `'danger'` | `true` |

**Union-Typ für erlaubte Werte:** `ButtonVariant` erlaubt nur drei Werte. Tippfehler fallen sofort auf:

```tsx
<Button label="OK" variant="green" />
// ❌ error TS2322: Type '"green"' is not assignable to type 'ButtonVariant | undefined'.
```

### 2.6 Überblick: Pflicht, optional, Standardwert

```tsx
// src/components/UserCard.tsx
import type { JSX } from 'react';

interface UserCardProps {
  name: string;          // Pflichtfeld
  age?: number;          // optional, ohne Standardwert -> kann undefined sein
  isOnline?: boolean;    // optional, Standard: false
  avatarUrl?: string;    // optional, ohne Standardwert
}

export function UserCard({ name, age, isOnline = false, avatarUrl }: UserCardProps): JSX.Element {
  return (
    <div className="user-card">
      {avatarUrl !== undefined && <img src={avatarUrl} alt={name} width={48} />}
      <h3>{name}</h3>
      {age !== undefined && <p>{age} Jahre</p>}
      <p>{isOnline ? '🟢 online' : '⚪ offline'}</p>
    </div>
  );
}
```

| Prop | Schreibweise | Muss übergeben werden? | Wert, wenn nicht übergeben |
|------|--------------|------------------------|----------------------------|
| `name` | `name: string` | **ja** | – (Fehler) |
| `age` | `age?: number` | nein | `undefined` → muss geprüft werden |
| `isOnline` | `isOnline?: boolean` + `isOnline = false` | nein | `false` |
| `avatarUrl` | `avatarUrl?: string` | nein | `undefined` → muss geprüft werden |

**Wann was?**

| Frage | Entscheidung |
|-------|--------------|
| Ist die Komponente ohne den Wert sinnlos? | **Pflichtfeld** (`label` bei einem Button) |
| Gibt es einen Wert, der fast immer passt? | **optional mit Standardwert** (`variant = 'primary'`) |
| Soll ohne den Wert etwas **weggelassen** werden? | **optional ohne Standardwert**, mit `!== undefined` prüfen (`avatarUrl`) |

---

## 3. Komponenten aufrufen

### 3.1 Werte übergeben

Props werden beim Aufruf wie **HTML-Attribute** geschrieben:

| Typ | Schreibweise | Beispiel |
|-----|--------------|----------|
| `string` | Anführungszeichen | `name="Lea"` |
| `string` aus Variable / Template | geschweifte Klammern | `name={userName}`, ``title={`Hallo ${userName}`}`` |
| `number` | geschweifte Klammern | `age={17}` |
| `boolean` `true` | nur der Name (Kurzform) | `disabled` (= `disabled={true}`) |
| `boolean` `false` | geschweifte Klammern oder weglassen | `isOnline={false}` |
| Ausdruck | geschweifte Klammern | `count={unread + 1}`, `isOnline={age >= 18}` |
| Funktion | geschweifte Klammern, **ohne** `()` | `onStep={handleStep}` |

> ⚠ `age="17"` übergibt den **String** `"17"`, nicht die Zahl. TypeScript meldet: `Type 'string' is not assignable to type 'number'.`

### 3.2 Beispiel: Badge

```tsx
// src/components/Badge.tsx
import type { JSX } from 'react';

interface BadgeProps {
  count: number;   // Pflichtfeld
  max?: number;    // optional, Standard: 99
}

export function Badge({ count, max = 99 }: BadgeProps): JSX.Element {
  const text: string = count > max ? `${max}+` : String(count);   // abgeleiteter Wert
  return <span className="badge">{text}</span>;
}
```

| Aufruf | Anzeige |
|--------|---------|
| `<Badge count={5} />` | `5` |
| `<Badge count={150} />` | `99+` (Standardwert `max = 99`) |
| `<Badge count={12} max={9} />` | `9+` |

### 3.3 Alle Beispiele aufgerufen

```tsx
// src/App.tsx
import { useState } from 'react';
import type { JSX } from 'react';
import { Greeting } from './components/Greeting';
import { Button } from './components/Button';
import { UserCard } from './components/UserCard';
import { Badge } from './components/Badge';
import { Card } from './components/Card';
import { StepButton } from './components/StepButton';

export function App(): JSX.Element {
  const [total, setTotal] = useState<number>(0);

  function handleStep(step: number): void {
    setTotal((prev: number): number => prev + step);
  }

  return (
    <main>
      <Greeting name="Anna" />

      <Button label="Speichern" />
      <Button label="Abbrechen" variant="secondary" />
      <Button label="Löschen" variant="danger" disabled />

      <UserCard name="Max" />
      <UserCard name="Lea" age={17} isOnline={true} avatarUrl="https://i.pravatar.cc/48" />

      <Badge count={5} />
      <Badge count={150} />
      <Badge count={12} max={9} />

      <Card title="Willkommen" footer="Stand: Dezember">
        <p>Das ist der Inhalt der Karte.</p>
        <Button label="Weiter" />
      </Card>

      <p>Summe: {total}</p>
      <StepButton onStep={handleStep} />
      <StepButton step={5} onStep={handleStep} />
    </main>
  );
}
```

**Erzeugtes HTML** (überprüft):

```html
<h2>Hallo Anna!</h2>
<button class="btn btn-primary">Speichern</button>
<button class="btn btn-secondary">Abbrechen</button>
<button class="btn btn-danger" disabled="">Löschen</button>
<div class="user-card"><h3>Max</h3><p>⚪ offline</p></div>
<div class="user-card"><img src="https://i.pravatar.cc/48" alt="Lea" width="48"/><h3>Lea</h3><p>17 Jahre</p><p>🟢 online</p></div>
<span class="badge">5</span>
<span class="badge">99+</span>
<span class="badge">9+</span>
…
```

### 3.4 TypeScript-Fehlermeldungen beim Aufruf

| Aufruf | Meldung (gekürzt) | Bedeutung |
|--------|-------------------|-----------|
| `<Button />` | `Property 'label' is missing … but required in type 'ButtonProps'` | Pflichtfeld fehlt |
| `<Button label="OK" variant="green" />` | `Type '"green"' is not assignable to type 'ButtonVariant \| undefined'` | Wert nicht im Union-Typ |
| `<Badge count="5" />` | `Type 'string' is not assignable to type 'number'` | falscher Typ (Anführungszeichen statt `{}`) |
| `<Greeting name="Anna" color="red" />` | `Property 'color' does not exist on type 'IntrinsicAttributes & GreetingProps'` | Prop gibt es nicht (Tippfehler?) |

> Diese Fehler erscheinen **im Editor** (rot unterwellt) und bei `npm run build`. Genau dafür schreibt man TypeScript.

### 3.5 Props sind schreibgeschützt

Eine Komponente darf ihre Props **nur lesen**, nie ändern. Die Daten gehören der Elternkomponente.

```tsx
function Badge({ count, max = 99 }: BadgeProps): JSX.Element {
  count = 0;   // ❌ Prop verändern: verboten
  …
}
```

> ⚠ TypeScript meldet hier **keinen** Fehler, denn `count` ist nach dem Destructuring eine lokale Variable. Es ist trotzdem falsch: React zeigt die Änderung nicht zuverlässig an, und beim nächsten Rendern kommt wieder der Wert der Eltern.

Muss sich ein Wert ändern, gibt es zwei Möglichkeiten:
- Der Wert gehört **nur** dieser Komponente → eigener **State** (`useState`).
- Der Wert gehört der **Elternkomponente** → Eltern halten den State und übergeben eine **Callback-Funktion** (Kapitel 5).

---

## 4. children

Alles, was **zwischen** öffnendem und schließendem Tag steht, kommt als spezielles Prop `children` an. Typ: **`ReactNode`** (Text, Zahl, JSX, mehrere Elemente, `null` …).

```tsx
// src/components/Card.tsx
import type { JSX, ReactNode } from 'react';

interface CardProps {
  title: string;        // Pflichtfeld
  children: ReactNode;  // Inhalt zwischen <Card> und </Card>
  footer?: string;      // optional
}

export function Card({ title, children, footer }: CardProps): JSX.Element {
  return (
    <section className="card">
      <h2>{title}</h2>
      <div className="card-body">{children}</div>
      {footer !== undefined && <footer>{footer}</footer>}
    </section>
  );
}
```

**Aufruf:**

```tsx
<Card title="Willkommen" footer="Stand: Dezember">
  <p>Das ist der Inhalt der Karte.</p>
  <Button label="Weiter" />
</Card>
```

> `children` ist ein **Pflichtfeld**, wenn es im Interface ohne `?` steht. `<Card title="Leer" />` würde dann einen Fehler liefern. Soll die Karte auch leer sein dürfen: `children?: ReactNode`.

---

## 5. Funktionen als Props (Callbacks)

Ein Kind kann seine Props nicht ändern. Damit es den Eltern etwas **melden** kann (Klick, Eingabe, Auswahl), bekommt es eine **Funktion** als Prop.

```tsx
// src/components/StepButton.tsx
import type { JSX } from 'react';

interface StepButtonProps {
  step?: number;                       // optional, Standard: 1
  onStep: (step: number) => void;      // Pflichtfeld: Funktion vom Elternteil
}

export function StepButton({ step = 1, onStep }: StepButtonProps): JSX.Element {
  return <button onClick={(): void => onStep(step)}>+{step}</button>;
}
```

**Aufruf in der Elternkomponente** (Ausschnitt aus `App.tsx`):

```tsx
const [total, setTotal] = useState<number>(0);   // State liegt bei den Eltern

function handleStep(step: number): void {
  setTotal((prev: number): number => prev + step);
}

<p>Summe: {total}</p>
<StepButton onStep={handleStep} />            {/* +1 */}
<StepButton step={5} onStep={handleStep} />   {/* +5 */}
```

**Ablauf beim Klick auf „+5“:**

1. `StepButton` ruft `onStep(5)` auf.
2. `onStep` **ist** `handleStep` aus `App` → `setTotal(prev => prev + 5)`.
3. `App` rendert neu und übergibt die neue Summe an `<p>`.

| Regel | Beispiel |
|-------|----------|
| Name des Props beginnt mit **`on`** | `onStep`, `onSelect`, `onClose` |
| Name der Funktion bei den Eltern beginnt mit **`handle`** | `handleStep`, `handleSelect` |
| Typ als **Funktionstyp** | `onStep: (step: number) => void` |
| Übergeben **ohne** Klammern | `onStep={handleStep}`, **nicht** `onStep={handleStep()}` |

---

## 6. Häufige Fehler

| ❌ Fehler | Folge | ✅ Lösung |
|----------|-------|----------|
| Komponentenname klein (`function userCard`) | `<userCard />` wird als HTML-Tag behandelt | PascalCase: `UserCard` |
| Props ohne Typ (`function Badge({ count })`) | `Binding element 'count' implicitly has an 'any' type.` | `({ count }: BadgeProps)` |
| `{ name, age }: { name: string, age: number }` direkt in der Signatur bei vielen Props | unübersichtlich | eigenes `interface …Props` |
| Zahl in Anführungszeichen (`age="17"`) | String statt Zahl, Typfehler | `age={17}` |
| Optionales Prop ohne Prüfung verwenden | `undefined` wird angezeigt oder Typfehler | `!== undefined` prüfen oder Standardwert |
| Standardwert im Interface schreiben (`variant: 'primary'`) | ist ein **Typ**, kein Standardwert | Standardwert beim Destructuring: `variant = 'primary'` |
| Prop in der Kindkomponente ändern | kein TS-Fehler, aber Änderung geht beim nächsten Rendern verloren | State + Callback-Prop |
| Funktion beim Übergeben aufrufen (`onStep={handleStep()}`) | Funktion läuft beim Rendern, nicht beim Klick | `onStep={handleStep}` |
| `children` vergessen im Interface | `Property 'children' does not exist on type 'CardProps'.` | `children: ReactNode` |

---

## 7. Spickzettel

```tsx
import type { JSX, ReactNode } from 'react';

type Size = 'small' | 'medium' | 'large';          // erlaubte Werte

interface InfoBoxProps {
  title: string;                                   // Pflicht
  size?: Size;                                     // optional, mit Standardwert
  isHighlighted?: boolean;                         // optional, mit Standardwert
  subtitle?: string;                               // optional, ohne Standardwert (prüfen!)
  children: ReactNode;                             // Inhalt zwischen den Tags
  onClose: () => void;                             // Callback an die Eltern
}

export function InfoBox({
  title,
  size = 'medium',                                 // Standardwerte beim Destructuring
  isHighlighted = false,
  subtitle,
  children,
  onClose,
}: InfoBoxProps): JSX.Element {
  return (
    <div className={`info-box ${size} ${isHighlighted ? 'highlight' : ''}`}>
      <h3>{title}</h3>
      {subtitle !== undefined && <p>{subtitle}</p>}
      {children}
      <button onClick={onClose}>✕</button>
    </div>
  );
}

// Aufruf:
<InfoBox title="Hinweis" size="large" isHighlighted onClose={handleClose}>
  <p>Morgen keine Schule.</p>
</InfoBox>
```

---

## Hilfreiche Links

- React – Your First Component: [react.dev/learn/your-first-component](https://react.dev/learn/your-first-component)
- React – Passing Props to a Component: [react.dev/learn/passing-props-to-a-component](https://react.dev/learn/passing-props-to-a-component)
- React – Using TypeScript: [react.dev/learn/typescript](https://react.dev/learn/typescript)
