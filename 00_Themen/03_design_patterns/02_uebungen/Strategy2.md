# 🧭 Design Patterns – Strategy Pattern
## Assignment: Navigation App

---

## 📘 Scenario

A navigation app calculates routes between two places.
Depending on how the user wants to travel, the route is calculated in a completely different way.

The system has a **Navigator** class that stores:

- Start location (string)
- Destination (string)
- The currently selected way of calculating the route

The user can choose between the following travel modes:

- **Car** – fastest route on roads, avoids footpaths
- **Bicycle** – prefers bike lanes and quiet streets
- **Walking** – shortest route, may use footpaths and stairs
- **PublicTransport** – uses bus and train connections

Every travel mode returns the **duration in minutes** (number) and a **description** of the route (string).
The user can **switch the travel mode at any time** without restarting the app.
Later, new modes (e.g. **E-Scooter**) must be added **without changing** the `Navigator` class.

---

## 🎯 Task

Create a **UML class diagram** that models this system using the **Strategy Pattern**.

Your diagram must include:

- A **RouteStrategy** interface
- The **Navigator** class (context)
- The four concrete strategies (**CarRoute**, **BicycleRoute**, **WalkingRoute**, **PublicTransportRoute**)

---

## 📐 Requirements

- Use correct UML notation
- Show all relevant attributes and methods with data types
- Use correct visibilities (`+`, `-`, `#`)
- Show correct relationships (realization, association with multiplicities)
- Apply the Strategy Pattern correctly
- All class, attribute and method names in **English**

---

## ⭐ Bonus

- Implement the diagram in **TypeScript** and write a short `main.ts` that calculates the same route with all four strategies.
- Add **EScooterRoute** and explain which existing classes you had to change.

---

**Viel Erfolg! 🎓**