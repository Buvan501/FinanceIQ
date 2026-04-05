import { createContext, useState, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { mockTransactions } from "../data/mockTransactions";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Global state with localStorage persistence
  const [transactions, setTransactions] = useLocalStorage("txns", []);
  const [role, setRole] = useLocalStorage("role", "viewer");
  const [darkMode, setDarkModeState] = useLocalStorage("darkMode", false);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    type: "All",
    sortBy: "date-desc",
    fromDate: "",
    toDate: "",
  });
  const [toast, setToast] = useState(null);

  // Mock API simulation on mount
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setTransactions(mockTransactions);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Apply dark mode class to document root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkModeState(!darkMode);
  };

  // Update filters (merge with existing)
  const updateFilters = (partial) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  };

  // Add transaction (prepend to array, id = "txn_" + timestamp)
  const addTransaction = (txn) => {
    const newTxn = {
      ...txn,
      id: `txn_${Date.now()}`,
    };
    setTransactions([newTxn, ...transactions]);
    showToast("Transaction added", "success");
  };

  // Edit transaction
  const editTransaction = (id, updatedTxn) => {
    setTransactions(
      transactions.map((txn) => (txn.id === id ? { ...txn, ...updatedTxn } : txn))
    );
    showToast("Transaction updated", "success");
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((txn) => txn.id !== id));
    showToast("Transaction deleted", "success");
  };

  // Show toast notification
  const showToast = (message, variant) => {
    setToast({ message, variant });
    setTimeout(() => setToast(null), 3000);
  };

  const value = {
    // State
    transactions,
    loading,
    role,
    darkMode,
    filters,
    toast,
    // Actions
    setRole,
    toggleDarkMode,
    setFilters: updateFilters,
    addTransaction,
    editTransaction,
    deleteTransaction,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
