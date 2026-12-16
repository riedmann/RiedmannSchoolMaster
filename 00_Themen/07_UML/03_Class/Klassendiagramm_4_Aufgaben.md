# Übung: UML-Klassendiagramm – Carsharing

Lies die Beschreibung und erstelle ein Klassendiagramm mit Attributen, Methoden, Datentypen, Sichtbarkeiten und Multiplizitäten. Verwende englische Bezeichner (z. B. `Vehicle`, `Car`, `Booking`, `Station`).

## Beschreibung

Ein Carsharing-Unternehmen verwaltet Fahrzeuge. Jedes Fahrzeug hat ein Kennzeichen, eine Marke und einen Kilometerstand. Es gibt keine „Fahrzeuge an sich“, sondern nur Autos (mit Anzahl der Sitzplätze und Kraftstoffart) und E-Bikes (mit Akkukapazität in Wattstunden). Jedes Fahrzeug berechnet seinen Preis pro Stunde selbst: Autos kosten 12 €, E-Bikes 4 €.

Die Fahrzeuge stehen an Stationen. Eine Station hat einen Namen (z. B. „Bahnhof Dornbirn“) und eine Adresse und kann beliebig viele Fahrzeuge haben. Jedes Fahrzeug gehört zu genau einer Station.

Privatkunden und Firmenkunden können Fahrzeuge buchen. Beide haben einen Namen und eine E-Mail-Adresse. Privatkunden haben zusätzlich ein Geburtsdatum, Firmenkunden einen Firmennamen und eine UID-Nummer. Jeder Privatkunde kann höchstens einen hinterlegten Führerschein haben (mit Führerscheinnummer und Ablaufdatum), bei manchen fehlt er noch.

Eine Buchung speichert Startzeitpunkt und Endzeitpunkt und kann ihren Gesamtpreis berechnen. Sie verweist auf genau ein Fahrzeug und genau einen Kunden. Ein Fahrzeug kann im Laufe der Zeit beliebig oft gebucht werden, ein Kunde kann beliebig viele Buchungen haben.

Sowohl Fahrzeuge als auch Kunden sollen exportiert werden können: Beide haben eine Methode `toCsv(): string`.

## Anforderungen

* Mindestens eine abstrakte Klasse mit abstrakter Methode
* Mindestens ein Interface, das von mehreren Klassen realisiert wird
* Vererbung, Realisierung und mindestens drei Assoziationen
* Die Multiplizitäten `1`, `0..1` und `0..*` kommen jeweils mindestens einmal vor
* `public`, `private` und `protected` jeweils mindestens einmal sinnvoll eingesetzt

## Zusatzaufgabe (optional)

Ergänze eine Methode, mit der eine Station alle Fahrzeuge zurückgibt, die zu einem bestimmten Zeitpunkt frei sind. Überlege, welche Klasse dafür welche Informationen braucht.
