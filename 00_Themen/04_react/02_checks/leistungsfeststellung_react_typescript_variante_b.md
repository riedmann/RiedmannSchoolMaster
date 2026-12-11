# Leistungsfeststellung: React & TypeScript (Grundlagen – Variante B)

**Name:** ___________________________ &emsp; **Datum:** _______________ &emsp; **Punkte:** _____ / 24

---

## Aufgabe 1: TypeScript-Interfaces, Props & optionale Parameter (6 Punkte)
Betrachte folgende React-Komponente `EventCard`:

```tsx
interface EventCardProps {
  title: string;
  location?: string;
  isSoldOut: boolean;
}

export function EventCard({ title, location = "Online", isSoldOut }: EventCardProps) {
  return (
    <div className="event-card">
      <h3>{title}</h3>
      <span>Ort: {location}</span>
      <p>Tickets: {isSoldOut ? "Ausverkauft" : "Verfügbar"}</p>
    </div>
  );
}
```

**Fragen:**
1. Woran erkennt man im TypeScript-Code, dass `location` ein **optionales Property** ist? *(1 Punkt)*
2. Was passiert beim Rendern von `<EventCard title="React Workshop" isSoldOut={false} />`, wenn `location` nicht übergeben wird, und warum? *(2 Punkte)*
3. Warum meldet TypeScript beim Aufruf `<EventCard title="React Workshop" />` einen Compiler-Fehler? *(1 Punkt)*
4. Wie müsste der Aufruf korrekt aussehen, wenn `"React Workshop"` in `"Wien"` stattfindet und ausverkauft ist? *(2 Punkte)*

---

## Aufgabe 2: State-Management mit `useState` & TypeScript (6 Punkte)
Analysiere die folgende `BookmarkButton`-Komponente:

```tsx
import { useState } from "react";

interface BookmarkButtonProps {
  initialBookmarks?: number;
}

export function BookmarkButton({ initialBookmarks = 10 }: BookmarkButtonProps) {
  const [bookmarks, setBookmarks] = useState<number>(initialBookmarks);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  const handleToggleBookmark = () => {
    if (isBookmarked) {
      setBookmarks(bookmarks - 1);
      setIsBookmarked(false);
    } else {
      setBookmarks(bookmarks + 1);
      setIsBookmarked(true);
    }
  };

  return (
    <button onClick={handleToggleBookmark}>
      {isBookmarked ? "Gespeichert" : "Merken"} ({bookmarks})
    </button>
  );
}
```

**Fragen:**
1. Erkläre die beiden Rückgabewerte `bookmarks` und `setBookmarks` von `useState<number>(initialBookmarks)`. *(2 Punkte)*
2. Warum darf man den State in React nicht direkt per `bookmarks = bookmarks + 1` verändern, sondern muss `setBookmarks(...)` verwenden? *(2 Punkte)*
3. Wofür steht `<number>` bzw. `<boolean>` beim Aufruf von `useState`? Wann wäre eine explizite Typangabe wie `useState<User | null>(null)` zwingend notwendig? *(2 Punkte)*

---

## Aufgabe 3: Verschachtelte Komponenten & Datenfluss (6 Punkte)
Ein Entwickler baut eine Kursübersicht aus zwei Komponenten (`CourseItem` und `CourseCatalog`):

```tsx
interface CourseItemProps {
  courseName: string;
  hours: number;
  bonusHours?: number;
}

function CourseItem({ courseName, hours, bonusHours }: CourseItemProps) {
  const totalHours = bonusHours ? hours + bonusHours : hours;

  return (
    <article className="course">
      <h4>{courseName}</h4>
      <p>Dauer: {totalHours} Stunden</p>
    </article>
  );
}

export function CourseCatalog() {
  return (
    <div>
      <CourseItem courseName="TypeScript Basics" hours={12} bonusHours={3} />
      <CourseItem courseName="CSS Grid" hours={8} />
    </div>
  );
}
```

**Fragen:**
1. Welche Komponente ist hier die **Elternkomponente (Parent)** und welche die **Kindkomponente (Child)**? Wie werden Daten zwischen ihnen weitergegeben? *(2 Punkte)*
2. Welche Dauer wird für `"TypeScript Basics"` und welche für `"CSS Grid"` im Browser angezeigt? *(2 Punkte)*
3. Warum ist `CourseItem` nicht mit `export` versehen, `CourseCatalog` aber schon? *(2 Punkte)*

---

## Aufgabe 4: Praxisaufgabe – Eigene Komponente schreiben (6 Punkte)
Schreibe eine vollständige React-Komponente `StockIndicator` in TypeScript (`tsx`), die folgende Anforderungen erfüllt:

1. Definiere ein TypeScript-Interface `StockIndicatorProps` mit:
  - `productName` (Pflichtfeld, Text)
  - `warehouse` (optional, Text, Standardwert soll `"Hauptlager"` sein)
2. Verwende `useState`, um zu speichern, ob der Artikel nachbestellt wurde (`isReordered`, Startwert `false`).
3. Die Komponente soll ein `<div>` rendern, das:
  - den `productName` und das `warehouse` anzeigt,
  - einen `<button>` enthält, der beim Klicken (`onClick`) den Zustand `isReordered` zwischen `true` und `false` umschaltet,
  - auf dem Button `"Bestellung stornieren"` anzeigt, wenn `isReordered` wahr ist, und `"Nachbestellen"`, wenn `isReordered` falsch ist.

---