# BudgetWise

BudgetWise is a multi-page personal finance tracker built with HTML, CSS, and JavaScript. It helps users manage income, expenses, monthly budgets, savings goals, and reports directly in the browser, with data stored locally using `localStorage`.

## Current App Flow

- `index.html` redirects users to the login page.
- `login.html` supports login, registration, and a demo login flow.
- `dashboard.html` shows balance, income, expenses, savings rate, charts, and quick insights.
- `transactions.html` manages income and expense entries with filters, tags, recurring entries, split expenses, CSV export, and bulk delete.
- `budget.html` lets users set monthly category budgets and manage savings goals.
- `reports.html` generates monthly summaries, charts, comparisons, and printable reports.
- `profile.html` handles profile updates, password changes, achievements, and data import/export.

## Features

- User registration and login stored in browser `localStorage`
- Dashboard with summary cards, category charts, budget progress, weekly summary, and recurring bill highlights
- Transaction management with income/expense types, notes, tags, recurring entries, split tracking, filters, pagination, and bulk actions
- Monthly budget planning by category
- Savings goal tracking with target amounts and deadlines
- Reports with category breakdown, monthly comparison, yearly overview, health score, and print support
- Profile management with theme preference, achievements, backup export, and import support
- Demo data loader for quickly exploring the app
- Responsive UI built with Bootstrap 5

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Bootstrap Icons
- jQuery
- Chart.js
- Browser `localStorage` for persistence

## Running the Project

This project currently works as a static front-end app.

1. Open `index.html` in a browser, or serve the folder with any simple static server.
2. Register a new account or use the demo login on `login.html`.
3. Start adding transactions, setting budgets, and generating reports.

## Project Structure

Ignored items from `.gitignore` are intentionally left out below.

```text
.
├── index.html
├── login.html
├── dashboard.html
├── transactions.html
├── budget.html
├── reports.html
├── profile.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── charts.js
│   └── storage.js
├── icon/
│   ├── favicon.ico
│   └── placeholder.svg
├── package.json
├── bun.lock
└── README.md
```

## Notes

- The active application logic is front-end focused and stores data in the browser.
- External UI libraries are loaded through CDN links in the HTML pages.
