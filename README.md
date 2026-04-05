# Finance Dashboard UI - Zorvyn Assignment

**Candidate:** Buvan Ranjan P  
**Email:** buvan0590@gmail.com  
**Role:** Frontend Developer Intern  
**Company:** Zorvyn FinTech Pvt. Ltd.  

A modern, responsive finance dashboard built with React and Tailwind CSS. Track your financial activity across three dedicated pages (Dashboard, Transactions, Insights) with role-based access control (Viewer vs Admin). Features include real-time filtering, data export, dark mode, and beautiful Recharts visualizations — all with zero backend required.

**Live Demo:** [https://finanace-iq.vercel.app/](https://finanace-iq.vercel.app/)

---

## Assignment Details & Implementation Approach

This project was built to fulfill the requirements of the Zorvyn "Finance Dashboard UI" assignment. The goal was to build a clean, interactive finance dashboard interface that evaluates the frontend development approach, UI/UX structure, and state management.

### Core Requirements Met

1. **Dashboard Overview**
   - Summary cards displaying Total Balance, Income, and Expenses.
   - Time-based visualization (6-month balance trend) and categorical visualization (spending breakdown donut chart).

2. **Transactions Section**
   - Displays a comprehensive list of transactions with Date, Amount, Category, and Type.
   - Includes basic features such as simple filtering, sorting, and search functionality.

3. **Basic Role-Based UI**
   - Simulated roles using a navbar dropdown toggle to change UI behavior seamlessly.
   - **Viewer:** Read-only access to view charts and transactions.
   - **Admin:** Can add, edit, and delete transactions.

4. **Insights Section**
   - Displays top spending category, monthly comparisons (income vs. expenses bar chart), and calculated insights like average monthly expense and month-over-month comparisons.

5. **State Management**
   - Implemented using React Context API for global state (transactions, role, dark mode) and Custom Hooks (`useLocalStorage` and `useFilteredTransactions`) to handle data properly and cleanly.

### Optional Enhancements Included

- **Dark Mode:** Fully supported and persists in `localStorage`.
- **Data Persistence:** All transactions and state persist via `localStorage`.
- **Mock API Integration:** Implemented an 800ms intentional delay to simulate network requests, complete with Skeleton loading states.
- **Animations/Transitions:** Custom fade-in page transitions and micro-interactions on hover.
- **Export Functionality:** Capability to export transaction data as CSV.

---

## Tech Stack

| Library | Purpose | Why Chosen |
|---------|---------|-----------|
| **React 19** | UI library | Latest stable version for performant UI rendering |
| **Vite** | Build tool | Lightning-fast HMR and optimized production builds |
| **Tailwind CSS 4** | Styling | Rapid, responsive, utility-first UI development and dark mode |
| **React Router v6** | Client-side routing | Declarative navigation for Dashboard, Transactions, and Insights |
| **Recharts** | Charting | Responsive, animated financial data visualizations |
| **lucide-react** | Icons | Crisp, scalable icon system |

---

## Setup Instructions

### Prerequisites
- **Node.js** 18+ (download at nodejs.org)
- **npm** 8+

### Installation & Running

```bash
# Clone the repository
git clone <your-repo-link>
cd finance-iq

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Features Showcase

- **Dashboard** — 3 summary cards, 6-month balance line chart, spending donut chart.
- **Transactions** — Full list with filtering, search, sorting, and CSV export. Admins can add, edit, and delete items. Form validations are built-in.
- **Insights** — Visualizations to uncover spending habits and trends.
- **Role-Based UI** — Easily testable using the Shield icon in the top right navbar.
- **State & Storage** — Uses `localStorage` to simulate a database.

---

## Project Structure

```text
src/
  context/          # AppContext.jsx for global state management
  hooks/            # Custom hooks (e.g., useLocalStorage, useFilteredTransactions)
  data/             # mockTransactions.js for initial seed data
  pages/            # Dashboard.jsx, Transactions.jsx, Insights.jsx
  components/       # Reusable UI parts (Navbar, Cards, Forms, charts/)
  App.jsx           # Main routing setup
  index.css         # Global styles & Tailwind
```

---

## Design and Experience Decisions

- **Color Palette:** Curated using indigo, emerald (income), and rose (expense) to map intuitively to financial data.
- **Responsiveness:** Adapts beautifully across mobile, tablet, and desktop viewports utilizing a mobile-first strategy.
- **Empty States:** Graceful handling of empty transaction data or charts.
- **Toast Notifications:** Provide instant contextual feedback on user actions (e.g., transaction created, export successful).
