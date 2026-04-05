import { useMemo } from "react";

export const useFilteredTransactions = (transactions, filters) => {
  return useMemo(() => {
    let result = [...transactions];

    // Search filter - case insensitive substring match on description
    if (filters.search && filters.search.trim()) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter((txn) =>
        txn.description.toLowerCase().includes(searchLower)
      );
    }

    // Category filter
    if (filters.category && filters.category !== "All") {
      result = result.filter((txn) => txn.category === filters.category);
    }

    // Type filter
    if (filters.type && filters.type !== "All") {
      result = result.filter((txn) => txn.type === filters.type);
    }

    // Date range filter - both fromDate and toDate must be valid
    if (filters.fromDate && filters.toDate) {
      const fromDate = new Date(filters.fromDate);
      const toDate = new Date(filters.toDate);
      result = result.filter((txn) => {
        const txnDate = new Date(txn.date);
        return txnDate >= fromDate && txnDate <= toDate;
      });
    }

    // Sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case "date-asc":
          result.sort((a, b) => new Date(a.date) - new Date(b.date));
          break;
        case "date-desc":
          result.sort((a, b) => new Date(b.date) - new Date(a.date));
          break;
        case "amount-asc":
          result.sort((a, b) => a.amount - b.amount);
          break;
        case "amount-desc":
          result.sort((a, b) => b.amount - a.amount);
          break;
        default:
          break;
      }
    }

    return result;
  }, [transactions, filters]);
};
