# Finance Dashboard - Development Guide

## 🚀 Quick Start

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:5173+
```

### Build for Production
```bash
# Create optimized bundle
npm run build

# Test production build locally
npm run preview
```

---

## 📚 How to Add Features

### 1. Add a New Page

**Step 1:** Create page component
```jsx
// src/pages/MyPage.jsx
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function MyPage() {
  const { transactions, darkMode } = useContext(AppContext);
  
  return (
    <div className="animate-fadeIn px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold">My Page</h1>
      {/* Add content here */}
    </div>
  );
}
```

**Step 2:** Add route to App.jsx
```jsx
import MyPage from './pages/MyPage';

<Route path="/mypage" element={<MyPage />} />
```

**Step 3:** Add navigation link to Navbar.jsx
```jsx
<NavLink to="/mypage" className={/* styling */}>
  My Page
</NavLink>
```

---

### 2. Add a New Component

**Step 1:** Create component with props
```jsx
// src/components/MyComponent.jsx
export default function MyComponent({ title, value }) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg p-6 transition-all duration-300 hover:scale-105">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
        {value}
      </p>
    </div>
  );
}
```

**Step 2:** Use in pages
```jsx
import MyComponent from '../components/MyComponent';

<MyComponent title="My Metric" value="₹1,234" />
```

---

### 3. Add a New Custom Hook

**Step 1:** Create hook with logic
```jsx
// src/hooks/useMyHook.js
import { useMemo } from 'react';

export const useMyHook = (data, options) => {
  return useMemo(() => {
    // Calculate derived state
    return processed;
  }, [data, options]);
};
```

**Step 2:** Use in components
```jsx
import { useMyHook } from '../hooks/useMyHook';

const result = useMyHook(transactions, filters);
```

---

### 4. Add a New Utility Function

**Option 1:** Add to existing helpers.js
```javascript
// src/utils/helpers.js
export const myFunction = (param1, param2) => {
  // Logic here
  return result;
};
```

**Option 2:** Use in components
```jsx
import { myFunction } from '../utils/helpers';

const result = myFunction(data, options);
```

---

### 5. Add a New Chart

**Step 1:** Create chart component
```jsx
// src/components/charts/MyChart.jsx
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import EmptyState from '../EmptyState';

export default function MyChart({ data }) {
  if (!data || data.length === 0) {
    return <EmptyState message="No data available" />;
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg p-6 transition-all duration-300">
      <BarChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" fill="#4f46e5" />
      </BarChart>
    </div>
  );
}
```

**Step 2:** Import and use
```jsx
import MyChart from '../components/charts/MyChart';

<MyChart data={chartData} />
```

---

### 6. Add a New Filter

**Step 1:** Update constants
```javascript
// src/utils/constants.js
export const MY_FILTERS = ['Option1', 'Option2', 'Option3'];
```

**Step 2:** Update AppContext
```jsx
// src/context/AppContext.jsx
const [filters, setFilters] = useState({
  // ... existing filters
  myFilter: 'all',
});
```

**Step 3:** Update useFilteredTransactions
```jsx
// src/hooks/useFilteredTransactions.js
if (filters.myFilter && filters.myFilter !== 'all') {
  filtered = filtered.filter(txn => txn.myField === filters.myFilter);
}
```

**Step 4:** Add filter input to page
```jsx
<select 
  value={filters.myFilter}
  onChange={(e) => setFilters({ myFilter: e.target.value })}
  className="/* Tailwind classes */"
>
  {MY_FILTERS.map(f => <option key={f}>{f}</option>)}
</select>
```

---

### 7. Add a New Icon

**Import from lucide-react:**
```jsx
import { MyIcon, AnotherIcon } from 'lucide-react';

// Use in JSX
<MyIcon size={24} className="text-indigo-600" />
```

**Available icons:** [lucide.dev](https://lucide.dev)

---

## 🎨 Styling Patterns

### Card Pattern
```jsx
<div className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg border border-gray-100 dark:border-gray-800 p-6 transition-all duration-300 hover:scale-105">
  {/* Content */}
</div>
```

### Button Pattern
```jsx
<button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
  Click Me
</button>
```

### Input Pattern
```jsx
<input
  type="text"
  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 hover:border-gray-400"
  placeholder="Enter value..."
/>
```

### Loading Skeleton Pattern
```jsx
{loading ? (
  <SkeletonCard height="h-64" />
) : (
  <YourComponent />
)}
```

### Empty State Pattern
```jsx
{data.length === 0 ? (
  <EmptyState message="No data available" />
) : (
  <DataDisplay data={data} />
)}
```

---

## 🔧 Common Components Usage

### SummaryCard
```jsx
<SummaryCard
  title="Total Balance"
  value={1234.50}
  accent="indigo" // indigo, emerald, rose
  trend={{ direction: 'up', percent: 15 }} // optional
/>
```

### Toast
```jsx
const { showToast } = useContext(AppContext);

showToast('Success message', 'success'); // success, error, info, warning
```

### TransactionTable
```jsx
<TransactionTable
  transactions={filteredTransactions}
  onEdit={(txn) => { /* handle edit */ }}
  onDelete={(id) => { /* handle delete */ }}
  role={role}
/>
```

---

## 🧪 Testing Tips

### Test Dark Mode
```javascript
// In browser console
document.documentElement.classList.add('dark');
document.documentElement.classList.remove('dark');
```

### Test Responsive Design
- Open DevTools (F12)
- Toggle device toolbar (Ctrl+Shift+M)
- Test at: 320px, 640px, 768px, 1024px, 1280px

### Test Performance
- Open Performance tab in DevTools
- Record user interactions
- Check for jank or slow-downs

### Test Accessibility
- Tab through UI (keyboard navigation)
- Check focus indicators visible
- Use ARIA labels on custom controls

---

## 🐛 Debugging

### Check State
```jsx
// In AppContext or component
console.log('Current state:', { transactions, role, filters });
```

### Check localStorage
```javascript
// In browser console
localStorage.getItem('financeiq_transactions');
localStorage.getItem('financeiq_role');
localStorage.getItem('financeiq_darkMode');
```

### Check HTTP Headers (for future API)
```javascript
// In Network tab, check:
// - Headers: Content-Type, Authorization
// - Cookies: session, CSRF token
```

### Common Issues

| Issue | Solution |
|-------|----------|
| Styles not applying | Clear cache (Ctrl+Shift+Delete), restart dev server |
| Dark mode not persisting | Check localStorage: `localStorage.getItem('financeiq_darkMode')` |
| Charts not displaying | Check data format, ensure non-empty array |
| Form validation failing | Check validation rules in constants & helpers |
| Animations choppy | Check performance tab, reduce animation complexity |

---

## 📦 Dependencies

### Core
- **react@19.2.4** - UI framework
- **react-dom@19.2.4** - DOM renderer
- **react-router-dom@7.14.0** - Routing

### Styling
- **tailwindcss@4.2.2** - CSS framework
- **@tailwindcss/vite@4.2.2** - Vite plugin

### Charts
- **recharts@3.8.1** - Charting library

### Icons
- **lucide-react@1.7.0** - Icon set

### Build
- **vite@8.0.3** - Build tool
- **@vitejs/plugin-react@6.0.1** - React plugin

---

## 🚀 Deployment Checklist

Before deploying:
- [ ] Run `npm run build` successfully
- [ ] Test production build locally with `npm run preview`
- [ ] Check no console errors
- [ ] Verify dark mode works
- [ ] Test all CRUD operations
- [ ] Test CSV export
- [ ] Check responsive design at 320px, 768px, 1280px
- [ ] Test keyboard navigation (Tab, Enter, Escape)
- [ ] Remove any `console.log` debug statements
- [ ] Update README with live demo URL
- [ ] Add .env.example with secrets (if needed)

---

## 📚 Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Recharts](https://recharts.org)
- [Lucide Icons](https://lucide.dev)
- [Vite Guide](https://vitejs.dev/guide/)

---
