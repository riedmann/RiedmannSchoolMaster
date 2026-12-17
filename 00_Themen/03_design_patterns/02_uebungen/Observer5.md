# 📈 Design Patterns – Observer Pattern
## Assignment: Stock Price Monitor

---

## 📘 Scenario

An online trading platform monitors the prices of stocks in real time.
Several parts of the application must react automatically whenever a stock price changes.

The system has a **Stock** class that tracks:

- Symbol (string), e.g. `"AAPL"`
- Current price (number)

Whenever the price changes, the following components must be notified:

- **PriceDisplay** – shows the new price on the screen
- **PriceAlert** – warns the user when the price drops **below a threshold** (number) that the user can set
- **TradeLogger** – writes every price change into a log (list of entries)

Components can **subscribe** to a stock and **unsubscribe** at any time.
The `Stock` class must **not** know the concrete component classes.

---

## 🎯 Task

Create a **UML class diagram** that models this system using the **Observer Pattern**.

Your diagram must include:

- An **Observable** interface
- An **Observer** interface
- The **Stock** class
- The three observer components (**PriceDisplay**, **PriceAlert**, **TradeLogger**)

---

## 📐 Requirements

- Use correct UML notation
- Show all relevant attributes and methods with data types
- Use correct visibilities (`+`, `-`, `#`)
- Show correct relationships (realization, association with multiplicities)
- Apply the Observer Pattern correctly
- All class, attribute and method names in **English**

---

## ⭐ Bonus

- Implement the diagram in **TypeScript** and write a short `main.ts` that changes the price three times and unsubscribes one observer in between.

---

**Viel Erfolg! 🎓**