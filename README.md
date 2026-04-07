# BudgetWise

BudgetWise is a multi-page personal finance tracker built with HTML, CSS, and JavaScript. This `dev` branch is the active development branch for the next stage of the project, focused on adding database-backed user storage, improving the UI/UX, and rolling in bug fixes and feature refinements.

## Development Branch Focus

- Add database support for storing user information instead of relying only on browser storage
- Improve the overall UI/UX across authentication, dashboard, budgeting, and reporting flows
- Fix existing bugs and stabilize app behavior
- Prepare the project for a more complete full-stack workflow

## Current Status

- The main application UI is already available as a multi-page front-end
- Most active user data in the current app still uses browser `localStorage`
- Database integration work has started in this branch through MySQL-related scripts
- This branch should be treated as the ongoing development version, not just the stable front-end snapshot

## Current App Flow

- `index.html` redirects users to the login page
- `login.html` supports login, registration, and a demo login flow
- `dashboard.html` shows balance, income, expenses, savings rate, charts, and quick insights
- `transactions.html` manages income and expense entries with filters, tags, recurring entries, split expenses, CSV export, and bulk delete
- `budget.html` lets users set monthly category budgets and manage savings goals
- `reports.html` generates monthly summaries, charts, comparisons, and printable reports
- `profile.html` handles profile updates, password changes, achievements, and data import/export

## Features

- User registration and login currently stored in browser `localStorage`
- Dashboard with summary cards, category charts, budget progress, weekly summary, and recurring bill highlights
- Transaction management with income/expense types, notes, tags, recurring entries, split tracking, filters, pagination, and bulk actions
- Monthly budget planning by category
- Savings goal tracking with target amounts and deadlines
- Reports with category breakdown, monthly comparison, yearly overview, health score, and print support
- Profile management with theme preference, achievements, backup export, and import support
- Demo data loader for quickly exploring the app
- Responsive UI built with Bootstrap 5

## Planned Improvements In Dev Branch

- Move user storage to a database-backed flow
- Connect front-end authentication with persistent backend data
- Refresh screens with improved UI/UX and better usability
- Continue bug fixing, cleanup, and codebase improvement

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Node.js scripts for database testing and integration
- Bootstrap 5
- Bootstrap Icons
- jQuery
- Chart.js
- MySQL with `mysql2`
- Browser `localStorage` for the current front-end persistence layer

## Running the Project

This branch currently contains a working front-end app plus in-progress database integration files.

1. Open `index.html` in a browser, or serve the folder with any simple static server.
2. Register a new account or use the demo login on `login.html`.
3. Start adding transactions, setting budgets, and generating reports.
4. Extend the database scripts as user persistence work continues.

## Project Structure

Ignored items from `.gitignore` are intentionally left out below.

```text
.
|-- index.html
|-- login.html
|-- dashboard.html
|-- transactions.html
|-- budget.html
|-- reports.html
|-- profile.html
|-- css/
|   `-- style.css
|-- js/
|   |-- app.js
|   |-- charts.js
|   |-- database.js
|   |-- storage.js
|   `-- test.js
|-- icon/
|   |-- favicon.ico
|   `-- placeholder.svg
|-- package.json
|-- bun.lock
`-- README.md
```

## Notes

- The current user-facing app is still primarily front-end based.
- This `dev` branch is intended for database integration, UI/UX improvements, and bug fixes.
- External UI libraries are loaded through CDN links in the HTML pages.
