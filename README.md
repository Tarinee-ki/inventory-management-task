Inventory Management Dashboard

How to Run
npm install
npm run dev

What's Built
- Product table with live price and stock data
- One-click "Increase all prices 10%" action
- Bonus: Natural language command input: try "reduce prices by 5%" or "reset"

Technical Decisions
Stack: React + Vite — fast to spin up, easy to extend into Next.js.
State: useState with immutable updates, no external libraries needed.
Command Parser: Regex-based NLP. Extracts intent (increase/decrease/reset) and percentage values from free-form input without an AI API call.
Styling: Inline style objects, zero dependencies, runs anywhere.