# Sprint – React Hooks: useState und useEffect – Aufgaben

> **Siehe auch:** `Hooks_1_Themenuebersicht.md` (Kompetenzen) · `Hooks_2_Lernunterlagen.md` (Theorie)
> **Konvention:** Antworten auf Deutsch, alle **Bezeichner** (Komponenten, Variablen, Funktionen, Interfaces) auf **Englisch**
> **TypeScript:** Jeder State hat einen **Typparameter** (`useState<T>`), jede Funktion einen **Rückgabetyp**, jeder Event-Handler einen **Event-Typ**. Kein `any`.
> **API:** [dummyjson.com](https://dummyjson.com)
> **Nicht Teil dieses Sprints:** Array-Funktionen (`map()`, `filter()`, `forEach()`, `reduce()` …) und Listen im State. Diese brauchst Du hier nicht.

---

## Übersicht

| Nr. | Aufgabe | Art | Punkte |
|-----|---------|-----|--------|
| 1 | Theoriefragen | schriftlich | 10 |
| 2 | Code lesen: Was passiert? | schriftlich | 14 |
| 3 | Fehler finden | schriftlich + Code | 12 |
| 4 | useState: Pizza-Bestellung | Code | 14 |
| 5 | useEffect: Pomodoro-Timer | Code | 12 |
| 6 | API: Rezept-Browser | Code | 20 |
| 7 | Eigene Mini-App | Code + Präsentation | 18 |
| **Summe** | | | **100** |
| Bonus | Custom Hook `useFetch<T>` | Code | +10 |

---

## Aufgabe 1 – Theoriefragen (10 Punkte)

Beantworte die Fragen in eigenen Worten (jeweils 2–4 Sätze).

1. Warum kann man in einer React-Komponente keine normale Variable (`let count = 0`) als Zähler verwenden? Nenne **beide** Gründe. *(2 P)*
2. Was gibt `useState<string>('')` zurück? Gib den **vollständigen Typ** des Rückgabewerts an. *(1 P)*
3. Welchen Typ erkennt TypeScript bei `useState(null)` ohne Typparameter, und welches Problem entsteht dadurch? Wie schreibt man es richtig? *(1 P)*
4. Wann läuft ein Effekt bei folgenden Dependency Arrays? (a) kein Array, (b) `[]`, (c) `[userId, page]` *(2 P)*
5. Wann genau ruft React die **Cleanup-Funktion** auf? Nenne beide Fälle. *(1 P)*
6. Warum darf man **nicht** `useEffect(async () => { … }, [])` schreiben? Wie löst man das? *(1 P)*
7. Was ist eine **Race Condition** beim Laden von Daten und wie verhindert `AbortController` sie? *(1 P)*
8. Warum läuft ein Effekt in der Entwicklung zweimal, im fertigen Build aber nur einmal? *(1 P)*

---

## Aufgabe 2 – Code lesen: Was passiert? (14 Punkte)

Beantworte die Fragen **ohne** den Code auszuführen. Begründe kurz. Danach darfst Du Deine Antworten im Browser überprüfen.

### 2.1 Schnappschuss *(3 P)*

```tsx
function Clicker(): JSX.Element {
  const [count, setCount] = useState<number>(0);

  function handleClick(): void {
    setCount(count + 1);
    setCount(count + 1);
    console.log(count);
  }

  return <button onClick={handleClick}>{count}</button>;
}
```

a) Was steht nach **einem** Klick auf dem Button?
b) Was wird in der Konsole ausgegeben?
c) Ändere den Code so, dass ein Klick um **2** erhöht.

### 2.2 Updater-Funktion *(2 P)*

```tsx
const [count, setCount] = useState<number>(0);

function handleA(): void {
  setCount((p: number): number => p + 1);
  setCount((p: number): number => p + 1);
  setCount((p: number): number => p + 1);
}

function handleB(): void {
  setCount(count + 5);
  setCount((p: number): number => p + 1);
}
```

Der Zähler steht auf 0. Man klickt **zuerst** den Button mit `handleA`, **danach** den Button mit `handleB`. Welche Werte werden nach jedem Klick angezeigt?

### 2.3 Dependency Array *(4 P)*

```tsx
function Deps(): JSX.Element {
  const [count, setCount] = useState<number>(0);
  const [name, setName] = useState<string>('');

  useEffect((): void => { console.log('1 every'); });
  useEffect((): void => { console.log('2 mount'); }, []);
  useEffect((): void => { console.log(`3 count=${count}`); }, [count]);

  return (
    <>
      <button onClick={(): void => setCount((c: number): number => c + 1)}>count</button>
      <button onClick={(): void => setName((n: string): string => n + 'x')}>name</button>
    </>
  );
}
```

Was wird ausgegeben (ohne `StrictMode`)
a) beim ersten Anzeigen,
b) nach einem Klick auf **count**,
c) danach nach einem Klick auf **name**?

### 2.4 Cleanup-Reihenfolge *(3 P)*

```tsx
function UserStatus({ userId }: { userId: number }): JSX.Element {
  useEffect((): (() => void) => {
    console.log(`start ${userId}`);
    return (): void => console.log(`stop ${userId}`);
  }, [userId]);

  return <p>User {userId}</p>;
}
```

Die Komponente wird mit `userId = 1` angezeigt. Danach ändert sich `userId` auf `2`. Zum Schluss wird die Komponente entfernt.
a) Schreibe die vollständige Konsolenausgabe in der richtigen Reihenfolge auf.
b) Was wird **zusätzlich** ausgegeben, wenn die App in `<StrictMode>` läuft?

### 2.5 Mutation *(2 P)*

```tsx
interface Profile {
  name: string;
  age: number;
}

function ProfileCard(): JSX.Element {
  const [profile, setProfile] = useState<Profile>({ name: 'Anna', age: 28 });

  function birthdayBad(): void {
    profile.age = profile.age + 1;
    setProfile(profile);
  }

  function birthdayGood(): void {
    setProfile((prev: Profile): Profile => ({ ...prev, age: prev.age + 1 }));
  }

  return (
    <>
      <span>{profile.age}</span>
      <button onClick={birthdayBad}>bad</button>
      <button onClick={birthdayGood}>good</button>
    </>
  );
}
```

Man klickt **zweimal** auf **bad** und danach **einmal** auf **good**. Welche Zahl steht nach jedem Klick im `<span>`? Erkläre, warum.

---

## Aufgabe 3 – Fehler finden (12 Punkte)

Jedes Code-Stück enthält **mindestens einen** Fehler. Beschreibe den Fehler, seine **Folge** und schreibe den **korrigierten** Code. *(je 2 P)*

### 3.1

```tsx
function Profile(): JSX.Element {
  const [user, setUser] = useState({ name: 'Anna', age: 28 });

  function birthday(): void {
    user.age = user.age + 1;
    setUser(user);
  }

  return <button onClick={birthday}>{user.name}: {user.age}</button>;
}
```

### 3.2

```tsx
function UserCard(): JSX.Element {
  const [user, setUser] = useState<User | null>(null);

  useEffect((): void => {
    fetch('https://dummyjson.com/users/1')
      .then((res: Response): Promise<User> => res.json() as Promise<User>)
      .then((data: User): void => setUser(data));
  });

  return <p>{user?.firstName}</p>;
}
```

### 3.3

```tsx
function Clock(): JSX.Element {
  const [time, setTime] = useState<string>(new Date().toLocaleTimeString());

  useEffect((): void => {
    setInterval((): void => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
  }, []);

  return <p>{time}</p>;
}
```

### 3.4

```tsx
function PostDetail({ postId }: { postId: number }): JSX.Element {
  const [post, setPost] = useState<Post | null>(null);

  useEffect(async (): Promise<void> => {
    const res: Response = await fetch(`https://dummyjson.com/posts/${postId}`);
    setPost((await res.json()) as Post);
  }, []);

  return <p>{post?.title}</p>;
}
```

*(Hinweis: zwei Fehler)*

### 3.5

```tsx
function Search({ isAdmin }: { isAdmin: boolean }): JSX.Element {
  if (!isAdmin) {
    return <p>Kein Zugriff</p>;
  }
  const [query, setQuery] = useState<string>('');

  return <input value={query} onChange={(e: ChangeEvent<HTMLInputElement>): void => setQuery(e.target.value)} />;
}
```

### 3.6

```tsx
function NameForm(): JSX.Element {
  const [firstName, setFirstName] = useState<string>('Anna');
  const [lastName, setLastName] = useState<string>('Huber');
  const [fullName, setFullName] = useState<string>('');

  useEffect((): void => {
    setFullName(`${firstName} ${lastName}`);
  }, [firstName, lastName]);

  return (
    <>
      <input value={firstName} onChange={(e: ChangeEvent<HTMLInputElement>): void => setFirstName(e.target.value)} />
      <input value={lastName} onChange={(e: ChangeEvent<HTMLInputElement>): void => setLastName(e.target.value)} />
      <p>{fullName}</p>
    </>
  );
}
```

*(Hinweis: Der Code funktioniert, ist aber unnötig kompliziert. Warum?)*

---

## Aufgabe 4 – useState: Pizza-Bestellung (14 Punkte)

Erstelle eine Komponente `PizzaOrderForm`.

**Gegeben:**

```ts
type PizzaSize = 'S' | 'M' | 'L';

interface PizzaOrder {
  customerName: string;
  size: PizzaSize;
  extraCheese: boolean;
  extraHam: boolean;
  quantity: number;
}

const BASE_PRICE: Record<PizzaSize, number> = { S: 8.0, M: 10.0, L: 13.0 };
const EXTRA_PRICE: number = 1.5;

const initialOrder: PizzaOrder = {
  customerName: '',
  size: 'M',
  extraCheese: false,
  extraHam: false,
  quantity: 1,
};
```

**Anforderungen:**

- [ ] **Ein** State `order` vom Typ `PizzaOrder`. Alle Felder werden mit Spread aktualisiert, **keine** Mutation. *(3 P)*
- [ ] Eingabefeld für den Namen, `<select>` für die Größe (`ChangeEvent<HTMLSelectElement>`), zwei Checkboxen für die Extras. *(3 P)*
- [ ] Buttons **+** und **−** für die Menge (1 bis 10) mit **Updater-Funktion**; der jeweilige Button wird an der Grenze deaktiviert. *(2 P)*
- [ ] **Einzelpreis** und **Gesamtpreis** werden als **abgeleitete Werte** berechnet, **nicht** als State. *(2 P)*
- [ ] Eigener State `couponCode: string`. Bei `HTL10` werden 10 % vom Gesamtpreis abgezogen. *(2 P)*
- [ ] Button **Bestellen** (nur aktiv, wenn ein Name eingegeben ist) zeigt eine Zusammenfassung (State `isSubmitted: boolean`). **Neue Bestellung** setzt alles auf `initialOrder` zurück. *(2 P)*

**Beispiel:** Größe L, Extra Käse, Menge 2 → (13,00 + 1,50) × 2 = **29,00 €**, mit `HTL10` **26,10 €**.

---

## Aufgabe 5 – useEffect: Pomodoro-Timer (12 Punkte)

Erstelle eine Komponente `PomodoroTimer`.

**Anforderungen:**

- [ ] Anzeige der Restzeit im Format `mm:ss` (Startwert 25:00). *(2 P)*
- [ ] Buttons **Start/Pause** und **Reset**. *(2 P)*
- [ ] Der Timer läuft mit `setInterval` in einem `useEffect` mit passendem Dependency Array und **Cleanup**. *(3 P)*
- [ ] Bei 00:00 stoppt der Timer automatisch. *(1 P)*
- [ ] Ein zweiter Effekt zeigt die Restzeit im **Browser-Tab** an (`document.title`). Beim Entfernen der Komponente wird der alte Titel wiederhergestellt. *(2 P)*
- [ ] Die Leertaste startet/pausiert den Timer (`keydown`-Listener an `window` mit Cleanup). *(2 P)*

**Test:** Starte, pausiere und starte den Timer mehrmals. Läuft er nach mehreren Klicks **schneller** als 1 Sekunde pro Sekunde, fehlt ein Cleanup.

---

## Aufgabe 6 – API: Rezept-Browser (20 Punkte)

Verwende die Rezept-API von dummyjson:

| Endpunkt | Liefert |
|----------|---------|
| `https://dummyjson.com/recipes/{id}` | ein Rezept (IDs 1 bis 50) |
| `https://dummyjson.com/quotes/random` | ein zufälliges Zitat |

### 6.1 Typen *(2 P)*

Lege in `apiTypes.ts` das Interface `Recipe` an, mindestens mit `id`, `name`, `cuisine`, `difficulty`, `prepTimeMinutes`, `cookTimeMinutes`, `servings`, `caloriesPerServing`, `rating`, `image`. Für `difficulty` einen Union-Typ verwenden (`'Easy' | 'Medium' | 'Hard'`).

### 6.2 Rezept-Detail mit Parameter *(8 P)*

Komponente `RecipeDetail` mit Prop `recipeId: number`:
- [ ] Lädt das Rezept per `useEffect` mit Dependency Array `[recipeId]`. *(2 P)*
- [ ] Zeigt Name, Bild, Küche, Schwierigkeit, Portionen, Bewertung und die **Gesamtzeit** (`prepTimeMinutes + cookTimeMinutes`, abgeleiteter Wert). *(2 P)*
- [ ] Beim Wechsel wird der alte Inhalt sofort entfernt und die alte Anfrage im Cleanup mit `AbortController` abgebrochen. *(2 P)*
- [ ] Ladeanzeige und Fehlermeldung, inklusive `res.ok`-Prüfung. *(2 P)*

### 6.3 Rezept-Browser *(6 P)*

Komponente `RecipeBrowser` (Elternkomponente):
- [ ] State `recipeId: number` (Start 1) und Buttons **◀ / ▶** (Grenzen 1 und 50, Updater-Funktion). *(2 P)*
- [ ] Eingabefeld, in das man direkt eine ID eingeben kann (`Number(e.target.value)`). Bei ID 999 muss eine verständliche Fehlermeldung erscheinen (die API antwortet mit 404). *(2 P)*
- [ ] Button **Zufallsrezept**: setzt eine zufällige ID zwischen 1 und 50 (`Math.floor(Math.random() * 50) + 1`). *(2 P)*

### 6.4 Zitat des Tages *(4 P)*

Komponente `QuoteBox` über dem Rezept:
- [ ] Lädt beim Mount **einmal** ein zufälliges Zitat (`[]`). *(2 P)*
- [ ] Button **Neues Zitat** lädt ein neues, ohne die Seite neu zu laden (Tipp: ein State als „Auslöser“ im Dependency Array). *(2 P)*

**Test für 6.2:** Im Netzwerk-Tab der DevTools auf „Slow 4G“ stellen und schnell mehrmals auf **▶** klicken. Es darf immer nur das **zuletzt gewählte** Rezept angezeigt werden; abgebrochene Anfragen erscheinen als *(canceled)*.

---

## Aufgabe 7 – Eigene Mini-App (18 Punkte)

Entwickle eine kleine App zu einem **eigenen Thema** mit einer frei wählbaren, öffentlichen API, die **einzelne Objekte** liefert (Ideen: [dummyjson.com](https://dummyjson.com) `/users/{id}`, [pokeapi.co](https://pokeapi.co) `/pokemon/{name}`, [open-meteo.com](https://open-meteo.com) aktuelles Wetter für eine Stadt).

**Pflicht-Konstrukte** (alle müssen vorkommen):

| Konstrukt | Punkte |
|-----------|--------|
| `useState` mit primitiven Typen **und** mit einem Objekt | 2 |
| Objekt im State mit Spread aktualisiert, Updater-Funktion verwendet | 3 |
| Mindestens ein **abgeleiteter Wert** | 1 |
| `useEffect` mit `[]` | 2 |
| `useEffect` mit Parameter im Dependency Array (ID, Suchbegriff, Filter …) | 3 |
| Cleanup-Funktion (`AbortController`, Timer oder Listener) | 2 |
| Lade- und Fehlerzustand | 2 |
| Vollständig typisiert, kein `any`, keine ESLint-Warnungen bei `react-hooks/exhaustive-deps` | 1 |
| Präsentation (3 Minuten): Wo wird welcher Hook verwendet und warum? | 2 |

---

## Bonus – Custom Hook `useFetch<T>` (+10 Punkte)

Schreibe einen eigenen, generischen Hook:

```ts
type FetchState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T };

function useFetch<T>(url: string): FetchState<T>;
```

- [ ] Lädt neu, wenn sich `url` ändert, mit `AbortController`. *(4 P)*
- [ ] Gibt eine **Discriminated Union** zurück. *(3 P)*
- [ ] Ersetze in Aufgabe 6.2 und 6.4 den Lade-Code durch `useFetch<Recipe>(…)` bzw. `useFetch<Quote>(…)`. *(3 P)*

---

## Abnahme (Checkliste vor der Abgabe)

- [ ] `npm run build` läuft ohne Fehler.
- [ ] `npm run lint` zeigt keine Warnungen.
- [ ] Jeder `useState` hat einen Typparameter, jede Funktion einen Rückgabetyp.
- [ ] Kein State wird direkt verändert (`obj.x = …`).
- [ ] Jeder Timer, Listener und `fetch` in einem Effekt hat einen Cleanup.
- [ ] In der Konsole erscheinen keine Fehler oder Warnungen.
- [ ] Bezeichner sind auf Englisch, Kommentare und Antworten auf Deutsch.

---

## Abgabe

- Aufgaben 1–3: als Markdown-Datei `antworten.md` im Projekt-Repository
- Aufgaben 4–7: Vite-Projekt im Repository, eine Komponente pro Datei unter `src/components/`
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
