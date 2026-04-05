# Finance Dashboard - Project Structure & Architecture

## 📁 Project Directory Structure

```
finance-iq/
├── public/
│   ├── vite.svg              # Vite logo
│   └── favicon.ico           # App icon
│
├── src/
│   ├── components/           # Reusable components
│   │   ├── Navbar.jsx        # Navigation bar with dark mode toggle
│   │   ├── SummaryCard.jsx   # Financial metric display card
│   │   ├── SkeletonCard.jsx  # Loading skeleton placeholder
│   │   ├── EmptyState.jsx    # Empty data state display
│   │   ├── Toast.jsx         # Notification system
│   │   ├── RoleSwitcher.jsx  # User role selector
│   │   ├── TransactionTable.jsx    # Transaction data table
│   │   ├── TransactionForm.jsx     # Add/Edit transaction modal
│   │   └── charts/
│   │       ├── BalanceLineChart.jsx      # 6-month balance trend
│   │       ├── SpendingDonutChart.jsx    # Category expense breakdown
│   │       └── MonthlyBarChart.jsx       # Income vs Expense comparison
│   │
│   ├── pages/                # Page components
│   │   ├── Dashboard.jsx     # Main overview page
│   │   ├── Transactions.jsx  # Transaction management page
│   │   └── Insights.jsx      # Analytics & insights page
│   │
│   ├── context/              # Global state management
│   │   └── AppContext.jsx    # Central app context provider
│   │
│   ├── hooks/                # Custom React hooks
│   │   ├── useLocalStorage.js     # localStorage persistence
│   │   └── useFilteredTransactions.js  # Transaction filtering logic
│   │
│   ├── utils/                # Utility functions
│   │   ├── helpers.js        # Helper functions (formatting, calculations)
│   │   └── constants.js      # App constants & configuration
│   │
│   ├── data/                 # Static data
│   │   └── mockTransactions.js     # 35 seed transactions
│   │
│   ├── App.jsx               # Main app component
│   ├── App.css               # Custom CSS & animations
│   ├── index.css             # Tailwind directives
│   └── main.jsx              # React entry point
│
├── index.html                # HTML template
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── package.json              # Dependencies & scripts
├── package-lock.json         # Dependency lock file
├── README.md                 # Project documentation
└── .gitignore                # Git ignore rules

```

---

## 🏗️ Architecture Overview

### **Component Hierarchy**
```
App
├── Navbar
├── Toast
└── Routes
    ├── Dashboard
    │   ├── SummaryCard (x3)
    │   ├── SkeletonCard (x2 during loading)
    │   ├── BalanceLineChart
    │   ├── SpendingDonutChart
    │   └── EmptyState (if no data)
    │
    ├── Transactions
    │   ├── Filter Bar
    │   ├── TransactionTable
    │   │   ├── Editor Icon
    │   │   └── Delete Icon
    │   ├── TransactionForm (modal)
    │   └── EmptyState (if no matches)
    │
    └── Insights
        ├── Top Category Card
        ├── MonthlyBarChart
        ├── SummaryCard (x3)
        └── EmptyState (if no data)
```

### **State Management Flow**
```
AppContext (Global State)
├── State
│   ├── transactions[] - Array of all transactions
│   ├── role - 'viewer' | 'admin'
│   ├── darkMode - Boolean
│   ├── loading - Boolean
│   ├── filters - { search, category, type, sortBy, fromDate, toDate }
│   └── toast - { message, type, show }
│
├── Actions
│   ├── setRole()
│   ├── toggleDarkMode()
│   ├── setFilters()
│   ├── addTransaction()
│   ├── editTransaction()
│   ├── deleteTransaction()
│   └── showToast()
│
└── Effects
    ├── Mock API simulation (800ms delay)
    ├── Dark mode DOM manipulation
    └── localStorage Persistence
```

### **Data Flow**
```
MockTransactions (35 entries)
         ↓
    AppContext
    (localStorage sync)
         ↓
    useFilteredTransactions Hook
    (search, category, type, date, sort)
         ↓
    Components (Display & Edit)
         ↓
    Actions (Add/Edit/Delete)
         ↓
    AppContext Update
         ↓
    localStorage Persistence
```

---

## 📊 Technology Stack

### **Frontend Framework**
- **React 19.2.4** - UI library with functional components & hooks
- **Vite 8.0.3** - Lightning-fast build tool with HMR

### **Styling**
- **Tailwind CSS 4.2.2** - Utility-first CSS framework
- **@tailwindcss/vite 4.2.2** - Vite integration for Tailwind

### **Routing**
- **React Router v7.14.0** - Client-side routing with BrowserRouter

### **Data Visualization**
- **Recharts 3.8.1** - React charting library
  - LineChart (balance trends)
  - PieChart (category breakdown)
  - BarChart (income vs expenses)

### **Icons**
- **lucide-react 1.7.0** - Icon library
  - Wallet, Menu, Settings, Plus, Download, Trash2, Pencil, etc.

### **State Management**
- **React Context API** - Built-in global state management
- **Custom Hooks** - useLocalStorage, useFilteredTransactions

### **Storage**
- **localStorage** - Browser's local storage (no backend required)

---

## 🔄 Key Features & Implementation

### **1. Transaction Management (CRUD)**
**Location:** `src/pages/Transactions.jsx` + `src/components/TransactionForm.jsx`

- **Create**: Admin can add new transactions via modal form
- **Read**: Display all transactions in table with filters
- **Update**: Admin can edit existing transactions
- **Delete**: Admin can remove transactions with confirmation
- **Features**: Date range filtering, CSV export, search, sort

### **2. Global State Management**
**Location:** `src/context/AppContext.jsx`

- Centralized state: transactions, role, darkMode, filters, toast
- Mock API simulation: 800ms delay for realistic UX
- Automatic localStorage persistence
- Role-based access control (Viewer = read-only, Admin = full CRUD)

### **3. Custom Hooks**
**Location:** `src/hooks/`

```javascript
// useLocalStorage.js - Generic key-value persistence
const [value, setValue] = useLocalStorage(key, initialValue);

// useFilteredTransactions.js - Advanced filtering with useMemo
const filtered = useFilteredTransactions(transactions, filters);
```

### **4. Financial Calculations**
**Location:** `src/pages/` with useMemo optimization

```javascript
- Total Income: Sum of all income transactions
- Total Expenses: Sum of all expense transactions
- Net Balance: Income - Expenses
- Month-over-Month Trend: % change vs previous month
- Top Category: Highest expense category
- Average Monthly Expense: Total expenses / unique months
```

### **5. Data Visualization**
**Location:** `src/components/charts/`

- **BalanceLineChart**: 6-month net balance trend with dots & tooltips
- **SpendingDonutChart**: Expenses by category (5 colors)
- **MonthlyBarChart**: 3-month income vs expenses comparison

### **6. Dark Mode**
**Triggered:** Toggle button in Navbar (Sun/Moon icon)
**Implementation:**
- Uses Tailwind's `dark:` prefix utilities
- Adds/removes "dark" class on `document.documentElement`
- Persists to localStorage as `financeiq_darkMode`

### **7. Mock Data**
**Location:** `src/data/mockTransactions.js`

- 35 transactions spanning Jan-Mar 2026
- Real-world distribution:
  - 6 income entries (2/month: Salary + Freelance)
  - 28 expense entries (7 categories)
- Used for demo, replaced on add/edit/delete

---

## 🎨 Design System

### **Color Palette**
```javascript
Primary:   indigo-600   (#4f46e5)  - Buttons, links, accents
Success:   emerald-500  (#10b981)  - Income, positive
Danger:    rose-500     (#f43f5e)  - Expenses, negative
Warning:   amber-500    (#f59e0b)  - Highlights
Background: white/gray-950        - Light/dark mode
Text:      gray-900/gray-100      - Light/dark mode
```

### **Shadow System**
```
shadow-md:        Base card shadow (4px 6px)
hover:shadow-lg:  Hover state (10px 15px)
shadow-2xl:       Modal overlay (25px 25px)
```

### **Animation System**
```
Custom fadeIn:    0.4s ease-in-out (0% → 100% opacity)
Pulse:           Loading placeholders (infinite)
Scale:           Hover effects (105-125%)
Transitions:     Fast (150ms), Normal (300ms), Slow (500ms)
```

### **Typography**
```
Headings:    text-3xl font-bold (pages) / text-sm font-medium (cards)
Body:        text-sm / text-base color-gray-700 dark:color-gray-300
Labels:      text-xs font-medium color-gray-500 dark:color-gray-400
```

---

## 🚀 Build & Deployment

### **Development**
```bash
npm install      # Install dependencies
npm run dev      # Start dev server (http://localhost:5173+)
```

### **Production**
```bash
npm run build     # Create optimized build in dist/
npm run preview   # Preview production build locally
```

### **Deployment Options**
1. **Vercel** (Recommended)
   ```bash
   vercel --prod
   ```

2. **GitHub Pages**
   ```bash
   npm run build
   # Push dist/ to gh-pages branch
   ```

3. **Netlify**
   ```bash
   netlify deploy --prod --dir=dist
   ```

---

## 📝 File Responsibilities

### **Core Components**
| File | Purpose | Key Props |
|------|---------|-----------|
| Navbar | Fixed header, nav links, dark mode toggle | - |
| SummaryCard | Financial metric display | title, value, accent, trend |
| TransactionTable | Tabular transaction data | transactions, onEdit, onDelete |
| TransactionForm | Add/edit transaction modal | editingTxn, onClose |
| Toast | Global notifications | (auto cleanup 3s) |

### **Page Components**
| File | Purpose | Features |
|------|---------|----------|
| Dashboard | Overview with cards & charts | 3 summary cards, 2 charts, mock 800ms delay |
| Transactions | Full CRUD interface | Filters, search, date range, CSV export |
| Insights | Analytics & trends | Top category, monthly comparison, 3 insights |

### **State & Logic**
| File | Purpose | Key Exports |
|------|---------|------------|
| AppContext | Global state & actions | Context, Provider, useContext |
| useLocalStorage | Persistence hook | [value, setValue] |
| useFilteredTransactions | Filter/sort logic | filtered array via useMemo |
| MockTransactions | Seed data | 35 transaction objects |

### **Utilities**
| File | Purpose | Functions |
|------|---------|-----------|
| helpers.js | Formatting & calculations | formatCurrency, calculateAverage, etc. |
| constants.js | App configuration | CATEGORIES, ROLES, TOAST_TYPES, etc. |

---

## 🔒 Security & Performance

### **Security**
- ✅ No external API calls (100% client-side)
- ✅ No authentication required (role-based UI control)
- ✅ localStorage only stores non-sensitive demo data
- ✅ Input validation on all forms

### **Performance**
- ✅ **Code Splitting**: Lazy route loading (React Router)
- ✅ **Memoization**: useMemo on calculations & filtering
- ✅ **HMR**: Fast dev server with hot module replacement
- ✅ **Bundle Size**: ~600KB gzipped (Recharts is the largest)

---

## 🔮 Future Enhancements

1. **Backend Integration**
   - Replace mock API with real API calls
   - Add authentication & multi-user support
   - Database persistence (PostgreSQL, MongoDB)

2. **Advanced Features**
   - Budget alerts & notifications
   - Recurring transactions
   - Receipt uploads
   - Advanced analytics & ML predictions

3. **UI/UX**
   - Mobile app (React Native)
   - PWA support
   - Offline mode
   - Custom themes

4. **Performance**
   - Virtual scrolling for large datasets
   - Service workers for caching
   - Image optimization

---

## 📞 Support & Documentation

For questions or issues:
1. Check the README.md in project root
2. Review component PropTypes
3. Check mock data structure in mockTransactions.js
4. Test in browser DevTools

---
